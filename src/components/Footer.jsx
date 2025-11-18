import { ArrowUp } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-card relative border-t border-border mt-12 pt-8 flex flex-wrap justify-between items-center">
      {" "}
      <p className="text-8 text-muted-foreground">
        <span className="bg-gradient-to-r from-primary to-pink-500 text-transparent bg-clip-text font-bold">
        {" "}
        &copy; {new Date().getFullYear()} Dharani. All rights reserved.
        </span>
      </p>
      <a
        href="#hero"
        className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
      >
        <ArrowUp size={20} />
      </a>
    </footer>
  );
};
