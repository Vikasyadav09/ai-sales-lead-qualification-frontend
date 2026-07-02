"use client";

import { useNotes, useAddNote } from "@/hooks/use-activities";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, MessageSquare } from "lucide-react";

export default function LeadNotes({ leadId }: { leadId: string }) {
  const { data: notes, isLoading } = useNotes(leadId);
  const { mutate: addNote, isPending } = useAddNote();
  const [newNote, setNewNote] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    addNote(
      { id: leadId, data: { note: newNote } },
      {
        onSuccess: () => setNewNote(""),
      }
    );
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="bg-card border rounded-lg p-4 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            placeholder="Add a new note..."
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            className="min-h-[100px] resize-none"
          />
          <div className="flex justify-end">
            <Button type="submit" disabled={isPending || !newNote.trim()}>
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Add Note
            </Button>
          </div>
        </form>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-medium flex items-center gap-2">
          <MessageSquare className="h-5 w-5" />
          Note History
        </h3>
        
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
        ) : !notes || notes.length === 0 ? (
          <div className="text-center p-8 text-muted-foreground border border-dashed rounded-lg">
            No notes have been added to this lead yet.
          </div>
        ) : (
          <div className="space-y-4">
            {notes.map((note) => (
              <div key={note.id} className="bg-muted/30 border rounded-lg p-4 space-y-2">
                <div className="flex justify-between items-start text-sm">
                  <span className="font-medium text-foreground">User {note.user_id.substring(0,8)}</span>
                  <span className="text-muted-foreground">
                    {format(new Date(note.created_at), "MMM d, yyyy 'at' h:mm a")}
                  </span>
                </div>
                <p className="text-sm whitespace-pre-wrap text-muted-foreground">{note.note}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
