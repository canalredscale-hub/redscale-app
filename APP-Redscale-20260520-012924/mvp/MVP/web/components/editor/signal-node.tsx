"use client";

import { Handle, NodeResizer, Position, type Node, type NodeProps } from "@xyflow/react";

import type { SignalNodeData } from "@/lib/demo-data";

type SignalFlowNode = Node<SignalNodeData, "signal">;

const hueMap = {
  ember: "linear-gradient(135deg, rgba(204,108,63,0.95), rgba(164,78,43,0.95))",
  teal: "linear-gradient(135deg, rgba(43,122,120,0.96), rgba(23,81,80,0.94))",
  gold: "linear-gradient(135deg, rgba(213,166,87,0.96), rgba(175,126,53,0.94))",
  slate: "linear-gradient(135deg, rgba(79,94,109,0.95), rgba(53,64,75,0.94))",
};

export function SignalNode({ data, selected }: NodeProps<SignalFlowNode>) {
  return (
    <div className="signal-node-shell rounded-[28px] border border-[rgba(255,255,255,0.38)] bg-[rgba(255,252,245,0.98)] p-3 shadow-[var(--shadow-card)]">
      <NodeResizer minWidth={220} minHeight={126} isVisible={selected} lineClassName="!border-[var(--accent)]" />
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />

      <div className="rounded-[22px] p-4 text-white" style={{ background: hueMap[data.hue] }}>
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="text-[10px] uppercase tracking-[0.24em] text-white/70">Card</span>
          <span className="rounded-full border border-white/30 px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-white/80">
            pronto
          </span>
        </div>
        <p className="font-display text-lg font-semibold leading-tight">{data.title}</p>
        <p className="signal-node-note mt-3 text-sm leading-6 text-white/82">{data.note}</p>
      </div>
    </div>
  );
}
