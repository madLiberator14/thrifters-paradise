import { createOrder, listOrders } from "@/lib/store";
import products from "@/data/products";
import { ADMIN_SESSION_COOKIE, isValidAdminSession } from "@/lib/admin-session";

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function GET(request) {
  if (!isValidAdminSession(request.cookies.get(ADMIN_SESSION_COOKIE)?.value)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  return Response.json(await listOrders());
}

export async function POST(request) {
  const body = await request.json().catch(() => null);
  if (!body) return Response.json({ error: "Invalid JSON" }, { status: 400 });

  const customerInput = body.customer;
  const customer = {
    fullName: typeof customerInput?.fullName === "string" ? customerInput.fullName.trim() : "",
    email: typeof customerInput?.email === "string" ? customerInput.email.trim() : "",
    address: typeof customerInput?.address === "string" ? customerInput.address.trim() : "",
    city: typeof customerInput?.city === "string" ? customerInput.city.trim() : "",
    phone: typeof customerInput?.phone === "string" ? customerInput.phone.trim() : "",
  };
  const { items } = body;
  if (!customer.fullName || !validateEmail(customer.email) || !customer.address || !customer.city || !customer.phone) {
    return Response.json({ error: "Complete customer details are required" }, { status: 400 });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return Response.json({ error: "Your cart is empty" }, { status: 400 });
  }

  const normalizedItems = [];
  const quantitiesByVariant = new Map();
  for (const item of items) {
    if (!item || typeof item !== "object") {
      return Response.json({ error: "Invalid cart item" }, { status: 400 });
    }

    const productId = Number(item.id);
    const product = products.find((candidate) => candidate.id === productId);
    const quantity = Number(item.quantity);
    if (
      !product ||
      product.sold ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > product.stock
    ) {
      return Response.json({ error: "Invalid or unavailable cart item" }, { status: 400 });
    }

    const requestedVariantId = item.selectedVariant?.id;
    const variant = product.variants?.length
      ? product.variants.find((candidate) => candidate.id === requestedVariantId) ??
        (requestedVariantId ? null : product.variants[0])
      : null;
    if (product.variants?.length && !variant) {
      return Response.json({ error: "Invalid product variant" }, { status: 400 });
    }

    const cartKey = `${product.id}:${variant?.id ?? product.id}`;
    const combinedQuantity = (quantitiesByVariant.get(cartKey) ?? 0) + quantity;
    if (combinedQuantity > product.stock) {
      return Response.json({ error: "Requested quantity exceeds available stock" }, { status: 400 });
    }
    quantitiesByVariant.set(cartKey, combinedQuantity);

    normalizedItems.push({
      id: product.id,
      cartKey,
      name: product.name,
      price: product.price,
      quantity,
      variant: variant?.label ?? null,
    });
  }

  const calculatedTotal = normalizedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const order = await createOrder({ customer, items: normalizedItems, total: calculatedTotal });
  return Response.json(order, { status: 201 });
}
