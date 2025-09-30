import React, { useState, useEffect } from "react";
<><Header cartCount={cart.reduce((s, i) => s + i.qty, 0)} onOpen={() => setCartOpen(true)} onOpenCart={() => setCartOpen(true)} /><main className="max-w-6xl mx-auto p-6">
    {message && <div className="mb-4 p-3 rounded-md bg-green-50 text-green-800">{message}</div>}

    {view === "home" && (
        <section>
            <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div>
                    <h1 className="text-4xl font-extrabold">Discover your next adventure</h1>
                    <p className="mt-3 text-gray-600">Curated trips, flexible booking, and local experiences. Book with confidence.</p>
                    <div className="mt-6 flex gap-3">
                        <button onClick={() => window.scrollTo({ top: 900, behavior: 'smooth' })} className="px-4 py-2 rounded-lg bg-sky-600 text-white">Explore Trips</button>
                        <button onClick={() => setView('deals')} className="px-4 py-2 rounded-lg border">See Deals</button>
                    </div>
                </div>
                <div>
                    <div className="bg-white rounded-2xl p-4 shadow-md">
                        <div className="text-sm text-gray-500">Popular this month</div>
                        <div className="mt-3 space-y-3">
                            {trips.slice(0, 3).map((t) => (
                                <div key={t.id} className="flex items-center gap-3">
                                    <img src={t.img} className="w-16 h-12 object-cover rounded-md" />
                                    <div className="flex-1">
                                        <div className="text-sm font-medium">{t.title}</div>
                                        <div className="text-xs text-gray-500">From ${t.price}</div>
                                    </div>
                                    <div className="text-sm text-gray-500">{t.rating}★</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold">Trips</h2>
                <div className="text-sm text-gray-500">Showing curated experiences</div>
            </div>

            <TripsGrid trips={trips} onAdd={addToCart} />
        </section>
    )}

    {view === "deals" && (
        <section>
            <h2 className="text-2xl font-bold mb-4">Deals & Specials</h2>
            <div className="bg-white p-6 rounded-xl shadow">
                <p className="text-gray-600">Seasonal discounts and limited-time offers. (Demo content)</p>
            </div>
        </section>
    )}

    {view === "checkout" && (
        <section className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Checkout</h2>
            <div className="bg-white rounded-xl p-6 shadow">
                <CheckoutForm onSubmit={placeOrder} />
            </div>
        </section>
    )}

    {view === "confirmation" && (
        <section className="max-w-2xl mx-auto">
            <div className="bg-white rounded-xl p-6 shadow text-center">
                <h2 className="text-2xl font-bold">Booking Confirmed</h2>
                <p className="mt-3 text-gray-600">Thank you for booking with JetsetCo — a confirmation was sent to your email (demo).</p>
                <div className="mt-6">
                    <button onClick={() => setView('home')} className="px-4 py-2 bg-sky-600 text-white rounded-md">Back to Home</button>
                </div>
            </div>
        </section>
    )}
</main><footer className="bg-white border-t py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-sm text-gray-500">© {new Date().getFullYear()} JetsetCo — demo travel e-commerce site</div>
    </footer><CartModal open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} onRemove={removeFromCart} onCheckout={beginCheckout} /></>
</div>
);
}
