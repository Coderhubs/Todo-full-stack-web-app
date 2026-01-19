'use client';

// Using a mock AuthProvider since the actual Better Auth package is not available
// In a real implementation, this would wrap with the actual auth provider
export function AuthProvider({ children }: { children: React.ReactNode }) {
  return (
    <div>
      {children}
    </div>
  );
}