export function ErrorMessage({ message = "Something went wrong. Please try again." }: { message?: string }) {
  return <p role="alert" className="rounded-lg bg-red-50 p-4 text-sm text-red-700">{message}</p>;
}
