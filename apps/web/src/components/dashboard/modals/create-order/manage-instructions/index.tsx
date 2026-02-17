import Modal from '@/components/dashboard/Modal';
import DataTableList from '@/components/dashboard/table/data-table-list';
import MultiSelect from '@/components/input/multi-select';
import { SelectOption } from '@/components/input/select';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';

interface AddedInstruction {
  id: string;
  instructionType: string;
  note: string;
}

interface InstructionFormData {
  instructionTypes: string[]; // Array for multi-select
  note: string;
}

const instructionTypeOptions: SelectOption[] = [
  {
    value: 'pickup',
    label: 'Pickup',
  },
  {
    value: 'delivery',
    label: 'Delivery',
  },
  {
    value: 'return',
    label: 'Return',
  },
];

const ManageInstructionsModal = () => {
  const [open, setOpen] = useState<boolean>(false);
  const [addedInstructions, setAddedInstructions] = useState<
    AddedInstruction[]
  >([]);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InstructionFormData>({
    defaultValues: {
      instructionTypes: [], // Initialize as empty array
      note: '',
    },
  });

  const handleClose = () => {
    setOpen(false);
  };

  const handleCancel = () => {
    setOpen(false);
    reset();
  };

  const handleConfirm = () => {
    setOpen(false);
    console.log('Saved instructions:', addedInstructions);
  };

  const onAddInstruction = (data: InstructionFormData) => {
    // Create one entry for each selected instruction type
    const newInstructions: AddedInstruction[] = data.instructionTypes.map(
      type => ({
        id: `${Date.now()}-${type}-${Math.random()}`,
        instructionType: type,
        note: data.note,
      })
    );

    setAddedInstructions([...addedInstructions, ...newInstructions]);
    reset();
  };

  const handleRemoveInstruction = (id: string | number) => {
    setAddedInstructions(addedInstructions.filter(inst => inst.id !== id));
  };

  return (
    <>
      <Button variant="tertiary" onClick={() => setOpen(true)}>
        Open Manage Instructions Modal
      </Button>
      <Modal
        open={open}
        onClose={handleClose}
        onCancel={handleCancel}
        title={'Manage Instructions'}
        showFooter
        confirmText="Save"
        cancelText="Cancel"
        onConfirm={handleConfirm}
      >
        <div className="flex flex-col gap-4">
          <form
            className="grid grid-cols-12 gap-4"
            onSubmit={handleSubmit(onAddInstruction)}
          >
            <div className="col-span-12 space-y-2">
              <Label htmlFor="instruction-type" className="block">
                Instruction Type{' '}
                <span className="text-destructive-foreground">*</span>
              </Label>
              <Controller
                name="instructionTypes"
                control={control}
                rules={{
                  required: 'At least one instruction type is required',
                  validate: value =>
                    value.length > 0 ||
                    'At least one instruction type is required',
                }}
                render={({ field }) => (
                  <MultiSelect
                    options={instructionTypeOptions}
                    value={field.value}
                    onChange={v => field.onChange(v)}
                    placeholder={'Select instruction types'}
                    showSearch
                  />
                )}
              />
              {errors.instructionTypes && (
                <p className="text-destructive-foreground text-xs mt-1">
                  {errors.instructionTypes.message}
                </p>
              )}
            </div>
            <div className="col-span-12 space-y-2">
              <Label htmlFor="instruction-note" className="block">
                Instruction Notes{' '}
                <span className="text-destructive-foreground">*</span>
              </Label>
              <Controller
                name="note"
                control={control}
                rules={{ required: 'Instruction note is required' }}
                render={({ field }) => (
                  <Textarea
                    placeholder="Type instructions here..."
                    {...field}
                    rows={3}
                  />
                )}
              />
              {errors.note && (
                <p className="text-destructive-foreground text-xs mt-1">
                  {errors.note.message}
                </p>
              )}
            </div>
            <div className="col-span-12 flex justify-end">
              <Button type="submit" variant="outline">
                Add Instruction
              </Button>
            </div>
          </form>

          <DataTableList<AddedInstruction>
            title="Added Instructions"
            data={addedInstructions}
            columns={[
              {
                header: 'Instruction Type',
                key: 'instructionType',
                render: instruction =>
                  instructionTypeOptions.find(
                    opt => opt.value === instruction.instructionType
                  )?.label || instruction.instructionType,
              },
              {
                header: 'Instruction Notes',
                key: 'note',
                render: instruction => (
                  <span className="block text-left">{instruction.note}</span>
                ),
              },
            ]}
            emptyMessage="No instructions added yet. Add an instruction using the form above."
            onRemove={handleRemoveInstruction}
            removeButtonText="Remove"
            showRemoveButton
          />
        </div>
      </Modal>
    </>
  );
};

export default ManageInstructionsModal;
