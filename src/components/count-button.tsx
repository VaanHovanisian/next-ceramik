import React from "react";
import { cn } from "@/lib/utils";
import { Button } from "./ui";
import { Minus, Plus } from "lucide-react";

interface Props {
  className?: string;
  count: number;
  increment: () => Promise<void>;
  decrement: () => Promise<void>;
}

export const CountButton: React.FC<Props> = (props) => {
  const { className, count, increment, decrement } = props;
  const [loading, setLoading] = React.useState(false);
  const updateCount = async (mode: "+" | "-") => {
    setLoading(true);
    if (mode === "+") {
      await increment();
    } else {
      await decrement();
    }
    setLoading(false);
  };
  return (
    <div className={cn("flex items-center gap-2 justify-center", className)}>
      <Button
        disabled={loading || count === 1}
        className={cn({ "pointer-events-none opacity-50": count === 1 })}
        onClick={() => updateCount("-")}
      >
        <Minus />
      </Button>
      <span>{count}</span>{" "}
      <Button disabled={loading} onClick={() => updateCount("+")}>
        <Plus />
      </Button>
    </div>
  );
};
