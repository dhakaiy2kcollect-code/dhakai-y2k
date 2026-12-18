"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[60] animate-in fade-in duration-300"
        onClick={() => setIsCartOpen(false)}
      ></div>

      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-gradient-to-b from-[#0f0f0f] to-[#0a0a0a] border-l border-red-main/30 z-[70] flex flex-col shadow-[0_0_60px_rgba(220,20,60,0.15)] animate-in slide-in-from-right duration-300 overscroll-contain">
        
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <div>
            <h2 className="font-display text-2xl tracking-widest text-offwhite">YOUR CART</h2>
            <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider">
              {cart.length} {cart.length === 1 ? "item" : "items"}
            </p>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-red-glow hover:border-red-glow transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 overscroll-contain">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-20 h-20 rounded-full border border-gray-800 flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" />
                </svg>
              </div>
              <p className="text-gray-400 mb-6">Your cart is empty.</p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="border border-red-glow text-red-glow px-6 py-2 font-display tracking-widest text-sm hover:bg-red-glow hover:text-offwhite transition"
              >
                CONTINUE SHOPPING
              </button>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div
                key={`${item.product.id}-${item.color || "default"}-${idx}`}
                className="group flex gap-4 border border-gray-800 hover:border-red-glow/40 p-4 rounded-lg bg-gradient-to-br from-[#0f0f0f] to-[#0a0a0a] transition-all"
              >
                <div className="w-20 h-20 bg-surface flex-shrink-0 flex items-center justify-center border border-gray-800 rounded overflow-hidden">
                  {item.product.image ? (
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <span className="text-xs text-gray-600 text-center px-1">No Img</span>
                  )}
                </div>

                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <h3 className="font-display tracking-wider text-offwhite truncate">
                      {item.product.name}
                    </h3>
                    {item.color && (
                      <p className="text-xs text-gray-500 mt-0.5">Color: {item.color}</p>
                    )}
                    <p className="text-red-glow font-bold text-sm mt-1">৳ {item.product.price}</p>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-gray-700 rounded">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.color)}
                        className="px-2 py-1 text-gray-400 hover:text-offwhite transition"
                      >
                        −
                      </button>
                      <span className="px-2 py-1 text-offwhite text-xs font-bold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.color)}
                        className="px-2 py-1 text-gray-400 hover:text-offwhite transition"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.product.id, item.color)}
                      className="text-gray-500 hover:text-red-glow text-xs underline transition"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-gray-800 bg-[#0a0a0a]">
            <div className="space-y-2 mb-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400 tracking-widest uppercase">Subtotal</span>
                <span className="text-offwhite font-bold">৳ {cartTotal}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400 tracking-widest uppercase">Delivery</span>
                <span className="text-gray-500 text-xs">Calculated at checkout</span>
              </div>
            </div>

            <div className="flex justify-between items-center border-t border-gray-800 pt-4 mb-6">
              <span className="font-display text-xl text-offwhite tracking-widest">TOTAL</span>
              <span className="font-display text-3xl text-red-glow drop-shadow-[0_0_10px_rgba(220,20,60,0.4)]">
                ৳ {cartTotal}
              </span>
            </div>

            <Link
              href="/checkout"
              onClick={() => setIsCartOpen(false)}
              className="w-full block text-center bg-gradient-to-r from-red-main to-red-glow text-offwhite font-display tracking-widest py-4 hover:opacity-90 transition-all rounded-lg shadow-[0_0_20px_rgba(220,20,60,0.3)]"
            >
              CHECKOUT
            </Link>

            <p className="text-center text-[10px] text-gray-600 mt-4 uppercase tracking-widest">
              Secure checkout • Cash on Delivery
            </p>
          </div>
        )}
      </div>
    </>
  );
}