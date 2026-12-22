import { updateStatus as updateUserStatus } from "@/actions/App/Http/Controllers/UserController";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Form } from "@inertiajs/react";
import { Check, X } from "lucide-react";
import type { UserRecord } from "./types";

type Props = {
    user: UserRecord;
};

type StatusFormProps = {
    user: UserRecord;
    status: "approved" | "rejected";
};

function StatusForm({ user, status }: StatusFormProps) {
    const label = status === "approved" ? "Approve" : "Reject";
    const Icon = status === "approved" ? Check : X;
    
    return (
        <Form action={updateUserStatus(user.id)}>
            {({ processing, errors }) => {
                return (
                    <div className="grid gap-1">
                        <input type="hidden" name="status" value={status} />
                        <Button
                            type="submit"
                            size="icon"
                            variant={
                                status === "rejected"
                                    ? "destructive"
                                    : "default"
                            }
                            className={
                                status === "approved"
                                    ? "rounded-l-md rounded-r-none"
                                    : "rounded-l-none rounded-r-md border-l-0"
                            }
                            aria-label={`${label} ${user.name}`}
                            title={`${label} ${user.name}`}
                            disabled={processing || user.status === status}
                        >
                            <Icon aria-hidden="true" />
                        </Button>
                    </div>
                );
            }}
        </Form>
    );
}

export default function UserStatusActions({ user }: Props) {
    return (
        <ButtonGroup aria-label={`Approval actions for ${user.name}`}>
            {(["approved", "rejected"] as const).map((status) => (
                <StatusForm key={status} user={user} status={status} />
            ))}
        </ButtonGroup>
    );
}
