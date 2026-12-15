"use client";

import { useEffect } from "react";

import { useCart } from "@/lib/cart-store";

export function ClearCart() {
  useEffect(() => {
    useCart.setState({ items: [] });
  }, []);

  return null;
}