import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

interface PlaceholderProps {
  title: string;
}

export default function Placeholder({ title }: PlaceholderProps) {
  return (
    <Layout>
      <div
        className="min-h-[60vh] flex flex-col items-center justify-center px-5 text-center"
        style={{ backgroundColor: "#170020" }}
      >
        <h1 className="font-poppins font-bold text-white text-4xl md:text-5xl mb-4">
          {title}
        </h1>
        <p className="font-poppins font-normal text-white/60 text-lg mb-8 max-w-md">
          This page is coming soon. Continue prompting to fill in this page's content.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center px-8 py-3 rounded-lg font-poppins font-semibold text-base text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: "#5F117C" }}
        >
          Back to Home
        </Link>
      </div>
    </Layout>
  );
}
