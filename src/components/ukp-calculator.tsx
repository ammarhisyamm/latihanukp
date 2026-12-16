import { useState } from "react";
import { Delete, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Operator = "+" | "-" | "*" | "/";

function compute(left: number, op: Operator, right: number): number {
  switch (op) {
    case "+":
      return left + right;
    case "-":
      return left - right;
    case "*":
      return left * right;
    case "/":
      return right === 0 ? NaN : left / right;
  }
}

function formatNumber(raw: string): string {
  if (!raw || raw === "Error") return raw || "0";
  const [intPart, decPart] = raw.split(".");
  const sign = intPart?.startsWith("-") ? "-" : "";
  const digits = (intPart ?? "0").replace("-", "");
  const formatted = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return decPart !== undefined ? `${sign}${formatted},${decPart}` : `${sign}${formatted}`;
}

const opSymbol: Record<Operator, string> = {
  "+": "+",
  "-": "−",
  "*": "×",
  "/": "÷",
};

export function UkpCalculator({ onClose }: { onClose: () => void }) {
  const [display, setDisplay] = useState("0");
  const [stored, setStored] = useState<number | null>(null);
  const [op, setOp] = useState<Operator | null>(null);
  const [resetNext, setResetNext] = useState(false);

  function inputDigit(d: string) {
    if (display === "Error" || resetNext) {
      setDisplay(d === "000" ? "0" : d);
      setResetNext(false);
      return;
    }
    if (display === "0") {
      setDisplay(d === "000" ? "0" : d);
      return;
    }
    if (display.length >= 16) return;
    setDisplay(display + d);
  }

  function inputDecimal() {
    if (display === "Error" || resetNext) {
      setDisplay("0.");
      setResetNext(false);
      return;
    }
    if (!display.includes(".")) setDisplay(display + ".");
  }

  function chooseOp(nextOp: Operator) {
    const current = Number(display);
    if (!Number.isFinite(current)) return;
    if (stored !== null && op && !resetNext) {
      const result = compute(stored, op, current);
      if (!Number.isFinite(result)) {
        setDisplay("Error");
        setStored(null);
        setOp(null);
        return;
      }
      const rounded = Number(result.toPrecision(12));
      setDisplay(String(rounded));
      setStored(rounded);
    } else {
      setStored(current);
    }
    setOp(nextOp);
    setResetNext(true);
  }

  function applyPercent() {
    const current = Number(display);
    if (!Number.isFinite(current)) return;
    const value =
      stored !== null && (op === "+" || op === "-")
        ? (stored * current) / 100
        : current / 100;
    setDisplay(String(Number(value.toPrecision(12))));
    setResetNext(false);
  }

  function equals() {
    if (stored === null || !op) return;
    const current = Number(display);
    const result = compute(stored, op, current);
    if (!Number.isFinite(result)) {
      setDisplay("Error");
    } else {
      setDisplay(String(Number(result.toPrecision(12))));
    }
    setStored(null);
    setOp(null);
    setResetNext(true);
  }

  function clear() {
    setDisplay("0");
    setStored(null);
    setOp(null);
    setResetNext(false);
  }

  function backspace() {
    if (display === "Error" || resetNext) {
      setDisplay("0");
      setResetNext(false);
      return;
    }
    setDisplay(display.length > 1 ? display.slice(0, -1) : "0");
  }

  const keys: { label: string; kind?: "op" | "accent" | "muted"; onClick: () => void }[] = [
    { label: "C", kind: "muted", onClick: clear },
    { label: "%", kind: "muted", onClick: applyPercent },
    { label: "÷", kind: "op", onClick: () => chooseOp("/") },
    { label: "×", kind: "op", onClick: () => chooseOp("*") },
    { label: "7", onClick: () => inputDigit("7") },
    { label: "8", onClick: () => inputDigit("8") },
    { label: "9", onClick: () => inputDigit("9") },
    { label: "−", kind: "op", onClick: () => chooseOp("-") },
    { label: "4", onClick: () => inputDigit("4") },
    { label: "5", onClick: () => inputDigit("5") },
    { label: "6", onClick: () => inputDigit("6") },
    { label: "+", kind: "op", onClick: () => chooseOp("+") },
    { label: "1", onClick: () => inputDigit("1") },
    { label: "2", onClick: () => inputDigit("2") },
    { label: "3", onClick: () => inputDigit("3") },
    { label: "=", kind: "accent", onClick: equals },
    { label: "0", onClick: () => inputDigit("0") },
    { label: "000", onClick: () => inputDigit("000") },
    { label: ",", onClick: inputDecimal },
  ];

  return (
    <div
      role="region"
      aria-label="Kalkulator bantu hitung"
      className="rounded-xl border bg-background p-3 shadow-sm"
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-muted-foreground">Kalkulator CAT</span>
        <Button variant="ghost" size="xs" onClick={onClose} aria-label="Tutup kalkulator">
          <X className="size-3.5" aria-hidden="true" />
        </Button>
      </div>
      <div className="mb-2.5 rounded-lg border bg-card px-3 py-2 text-right tabular-nums">
        <div className="min-h-4 text-xs text-muted-foreground">
          {stored !== null && op ? `${formatNumber(String(stored))} ${opSymbol[op]}` : "\u00A0"}
        </div>
        <div className="truncate text-xl font-bold tracking-tight" aria-live="polite">
          {formatNumber(display)}
        </div>
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {keys.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={item.onClick}
            className={cn(
              "flex h-10 items-center justify-center rounded-lg border text-sm font-semibold transition-colors active:scale-[0.98]",
              item.kind === "accent" &&
                "border-primary bg-primary text-primary-foreground hover:bg-primary/90",
              item.kind === "op" &&
                "border-primary/25 bg-primary/5 text-primary hover:bg-primary/10",
              item.kind === "muted" && "bg-muted text-foreground hover:bg-muted/80",
              !item.kind && "bg-card hover:bg-muted/60",
            )}
          >
            {item.label}
          </button>
        ))}
        <button
          type="button"
          onClick={backspace}
          aria-label="Hapus satu digit"
          className="flex h-10 items-center justify-center rounded-lg border bg-muted text-foreground hover:bg-muted/80"
        >
          <Delete className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
