import { generateId } from '@/lib/utils';
import type { Order, ShippingAddress, PaymentMethod } from '@/types/order';
import type { Cart } from '@/types/cart';

export const orderService = {
  async create(cart: Cart, shippingAddress: ShippingAddress, paymentMethod: PaymentMethod): Promise<Order> {
    // Simulate order creation — in production this would call an API
    const order: Order = {
      id: generateId(),
      items: cart.items,
      shippingAddress,
      subtotal: cart.subtotal,
      discount: cart.discount,
      shippingFee: cart.shippingFee,
      total: cart.total,
      status: 'pending',
      paymentMethod,
      paymentStatus: paymentMethod === 'cash_on_delivery' ? 'pending' : 'paid',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    return order;
  },
};
