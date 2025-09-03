"use client";

import { useState } from 'react';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);

  const toggleForm = () => {
    setIsLogin(!isLogin);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background text-foreground">
      <div className="w-full max-w-md px-8 py-10 bg-card rounded-lg shadow-xl">
        <h3 className="text-3xl font-bold text-center mb-6">
          {isLogin ? 'Login to your account' : 'Create an account'}
        </h3>
        {isLogin ? (
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium" htmlFor="email">Email</label>
              <input type="email" placeholder="Email"
                     className="w-full px-4 py-2 mt-1 bg-input border border-border rounded-md focus:outline-none focus:ring-primary focus:border-primary text-foreground" />
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium" htmlFor="password">Password</label>
              <input type="password" placeholder="Password"
                     className="w-full px-4 py-2 mt-1 bg-input border border-border rounded-md focus:outline-none focus:ring-primary focus:border-primary text-foreground" />
            </div>
            <div className="flex items-center justify-between mt-6">
              <button className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-card">Login</button>
            </div>
            <div className="text-center mt-4">
              <a href="#" className="text-sm text-muted-foreground hover:underline">Forgot password?</a>
            </div>
          </form>
        ) : (
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium" htmlFor="email">Email</label>
              <input type="email" placeholder="Email"
                     className="w-full px-4 py-2 mt-1 bg-input border border-border rounded-md focus:outline-none focus:ring-primary focus:border-primary text-foreground" />
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium" htmlFor="password">Password</label>
              <input type="password" placeholder="Password"
                     className="w-full px-4 py-2 mt-1 bg-input border border-border rounded-md focus:outline-none focus:ring-primary focus:border-primary text-foreground" />
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium" htmlFor="confirm-password">Confirm Password</label>
              <input type="password" placeholder="Confirm Password"
                     className="w-full px-4 py-2 mt-1 bg-input border border-border rounded-md focus:outline-none focus:ring-primary focus:border-primary text-foreground" />
            </div>
            <div className="flex items-center justify-between mt-6">
              <button className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-card">Sign Up</button>
            </div>
          </form>
        )}
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button onClick={toggleForm} className="text-primary hover:underline ml-1 focus:outline-none focus:underline">
              {isLogin ? 'Sign Up' : 'Login'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}