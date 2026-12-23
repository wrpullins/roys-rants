import { type FC } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { useCreateBlogEntry } from "../../api/generated/hooks/useCreateBlogEntry";
import { getAllBlogEntriesQueryKey } from "../../api/generated/hooks/useGetAllBlogEntries";
import { useUpdateBlogEntry } from "../../api/generated/hooks/useUpdateBlogEntry";
import type { BlogEntryResponse, CreateBlogEntryRequest } from "../../api/generated/types";
import { useForm } from "../../hooks/useForm";
import { hasActiveSession, useAuthStore } from "../../hooks/useAuthStore";
import { Button } from "../../shared/Button";
import { useDialog } from "../../shared/dialog/useDialog";
import { TextEditor } from "../../shared/inputs/Editor";
import { Field } from "../../shared/inputs/Field";
import { TextInput } from "../../shared/inputs/InputText";
import Box from "../../shared/layout/Box";
import { spacing } from "../../theme";
import Row from "../../shared/layout/Row";

type EditorProps = { entry?: BlogEntryResponse };

const BlogForm: FC<EditorProps> = ({ entry }) => {
    const { close } = useDialog();
    const active = useAuthStore(hasActiveSession);
    const queryClient = useQueryClient();
    const onSuccess = () => {
        void queryClient.invalidateQueries({ queryKey: getAllBlogEntriesQueryKey() });
    };
    const create = useCreateBlogEntry({ mutation: { onSuccess } });
    const update = useUpdateBlogEntry({ mutation: { onSuccess } });
    const { isPending: pending, isError: error } = entry ? update : create;
    const { fields: { title, content }, formContent, validateForm } = useForm<CreateBlogEntryRequest>(
        { title: entry?.title ?? null, content: entry?.content ?? null },
        { title: { required: true, maxLength: 1000 }, content: { required: true } },
    );

    const save = () => {
        if (pending || !hasActiveSession(useAuthStore.getState()) || !validateForm()) return;
        const body = { ...formContent, title: formContent.title.trim() };
        if (entry) {
            if (entry.id != null) update.mutate({ path: { id: entry.id }, body }, { onSuccess: close });
        } else {
            create.mutate({ body }, { onSuccess: close });
        }
    };

    if (!active) return <p role="alert">Your session has expired. Sign in again to edit blog entries.</p>;

    return (
        <Box spacing={spacing.u}>
            <Field label="Title" htmlFor="title" error={title.error}>
                <TextInput id="title" value={title.value} onChange={title.update} disabled={pending}
                    aria-invalid={!!title.error} aria-describedby={title.error ? "title-error" : undefined} />
            </Field>
            <Field label="Content" error={content.error}>
                <TextEditor value={content.value} readOnly={pending}
                    onTextChange={(value, event) => content.update(event.textValue?.trim() ? value : null)}
                    aria-label="Content" aria-invalid={!!content.error} />
            </Field>
            {error && <div role="alert">Could not save the blog entry. Please try again.</div>}
            <Row justifyContent="flex-end" spacing={spacing.u}>
                <Button variant="secondary" onClick={close} disabled={pending}>Cancel</Button>
                <Button onClick={save} loading={pending}>{entry ? "Save changes" : "Create entry"}</Button>
            </Row>
        </Box>
    );
};

export const BlogEditorButton: FC<EditorProps> = ({ entry }) => {
    const active = useAuthStore(hasActiveSession);
    const dialog = useDialog();
    if (!active || (entry && entry.id == null)) return null;

    const open = () => dialog.show(
        <BlogForm entry={entry} />, undefined, null,
        entry ? "Edit blog entry" : "Create a new blog entry",
    );

    return entry
        ? <Button variant="secondary" onClick={open}>Edit</Button>
        : <Button onClick={open}><FontAwesomeIcon icon={faPlus} /> Create blog entry</Button>;
};
