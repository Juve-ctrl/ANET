"use client";

import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/utils";

type ModalProps = {
  open: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
  className?: string;
};

export function Modal({ open, title, children, onClose, className }: ModalProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-modal grid place-items-center bg-slate-950/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
      <section className={cn("w-full max-w-2xl rounded-panel border border-slate-200 bg-white shadow-enterprise dark:border-slate-800 dark:bg-slate-900", className)}>
        <header className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <h2 className="text-base font-semibold text-slate-950 dark:text-white">{title}</h2>
          <Button variant="ghost" onClick={onClose}>Close</Button>
        </header>
        <div className="p-5">{children}</div>
      </section>
    </div>
  );
}

export function Dialog(props: ModalProps) {
  return <Modal {...props} />;
}

export function ConfirmationDialog({ confirmLabel = "Confirm", onConfirm, ...props }: ModalProps & { confirmLabel?: string; onConfirm: () => void }) {
  return (
    <Modal {...props}>
      {props.children}
      <div className="mt-6 flex justify-end gap-3">
        <Button variant="outline" onClick={props.onClose}>Cancel</Button>
        <Button onClick={onConfirm}>{confirmLabel}</Button>
      </div>
    </Modal>
  );
}

export function ApprovalDialog(props: ModalProps & { onApprove: () => void }) {
  return <ConfirmationDialog confirmLabel="Approve" onConfirm={props.onApprove} {...props} />;
}

export function DeleteDialog(props: ModalProps & { onDelete: () => void }) {
  return <ConfirmationDialog confirmLabel="Delete" onConfirm={props.onDelete} {...props} />;
}

export function EmergencyDialog(props: ModalProps & { onAcknowledge: () => void }) {
  return (
    <Modal className="border-red-500 shadow-emergency" {...props}>
      {props.children}
      <div className="mt-6 flex justify-end">
        <Button variant="emergency" onClick={props.onAcknowledge}>Acknowledge Emergency</Button>
      </div>
    </Modal>
  );
}
