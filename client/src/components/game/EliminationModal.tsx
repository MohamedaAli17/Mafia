import { Modal } from "@/components/ui/Modal";

export function EliminationModal({
  open,
  name,
  onClose,
}: {
  open: boolean;
  name: string | null;
  onClose: () => void;
}) {
  return (
    <Modal open={open} title="Eliminated" onClose={onClose}>
      <p className="text-center text-slate-200">
        {name ? <span className="font-semibold text-white">{name}</span> : "Someone"} was eliminated.
      </p>
    </Modal>
  );
}
