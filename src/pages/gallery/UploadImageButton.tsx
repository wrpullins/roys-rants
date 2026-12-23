import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { getAllGalleryImagesQueryKey } from "../../api/generated/hooks/useGetAllGalleryImages";
import { useUploadGalleryEntry } from "../../api/generated/hooks/useUploadGalleryEntry";
import { hasActiveSession, useAuthStore } from "../../hooks/useAuthStore";
import { Button } from "../../shared/Button";
import { useDialog } from "../../shared/dialog/useDialog";
import { Field } from "../../shared/inputs/Field";
import { TextInput } from "../../shared/inputs/InputText";
import Box from "../../shared/layout/Box";
import Row from "../../shared/layout/Row";
import { spacing } from "../../theme";

function UploadForm() {
  const { close } = useDialog();
  const active = useAuthStore(hasActiveSession);
  const queryClient = useQueryClient();
  const [image, setImage] = useState<File>();
  const [title, setTitle] = useState<string | null>(null);
  const [description, setDescription] = useState<string | null>(null);
  const upload = useUploadGalleryEntry({
    mutation: {
      onSuccess: () => {
        void queryClient.invalidateQueries({ queryKey: getAllGalleryImagesQueryKey() });
      },
    },
  });
  const invalid = image && (!image.type.startsWith("image/") || !image.size);
  const pending = upload.isPending;

  function save() {
    if (!image || invalid || !title?.trim() || pending || !hasActiveSession(useAuthStore.getState())) return;
    upload.mutate({
      body: { image },
      query: { title: title.trim(), description: description?.trim() ?? "" },
    }, { onSuccess: close });
  }

  if (!active) return <p role="alert">Sign in again to upload an image.</p>;

  return (
    <Box spacing={spacing.u}>
      <Field label="Image" htmlFor="gallery-image" error={invalid ? "Choose a non-empty image file." : null}>
        <input type="file" id="gallery-image" accept="image/*" disabled={pending}
          aria-invalid={!!invalid} aria-describedby={invalid ? "gallery-image-error" : undefined}
          onChange={event => {
            upload.reset();
            setImage(event.target.files?.[0]);
          }} />
      </Field>
      <Field label="Title" htmlFor="gallery-title">
        <TextInput id="gallery-title" value={title} onChange={setTitle} required disabled={pending} />
      </Field>
      <Field label="Description (optional)" htmlFor="gallery-description">
        <TextInput id="gallery-description" value={description} onChange={setDescription} disabled={pending} />
      </Field>
      {upload.isError && <div role="alert">Could not upload the image. Please try again.</div>}
      <Row justifyContent="flex-end" spacing={spacing.u}>
        <Button variant="secondary" onClick={close} disabled={pending}>Cancel</Button>
        <Button onClick={save} loading={pending} disabled={!image || invalid || !title?.trim()}>Upload</Button>
      </Row>
    </Box>
  );
}

export function UploadImageButton() {
  const active = useAuthStore(hasActiveSession);
  const dialog = useDialog();
  if (!active) return null;
  return (
    <Button onClick={() => dialog.show(<UploadForm />, undefined, null, "Upload image")}>
      Upload image
    </Button>
  );
}
