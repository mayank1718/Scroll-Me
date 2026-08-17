import React from "react";
import { Heart, Send, Smile } from "lucide-react";

const dummyComments = [
  {
    id: 1,
    user: "alex.m",
    avatar: "A",
    text: "This edit is fire 🔥 The transition at the end was so smooth.",
    time: "2h",
  },
  {
    id: 2,
    user: "naia.photography",
    avatar: "N",
    text: "The color grade looks incredible. I need the exact preset 😍",
    time: "1h",
  },
  {
    id: 3,
    user: "jordan.creates",
    avatar: "J",
    text: "This should be a reel of the week. So cinematic.",
    time: "38m",
  },
  {
    id: 4,
    user: "milo.vibes",
    avatar: "M",
    text: "The sound and visuals match perfectly. Love this setup.",
    time: "12m",
  },
];

const CommentBox = ({ setShowComment }) => {
  return (
    <div className="mx-auto w-full max-w-md overflow-hidden rounded-[28px] border border-white/10 bg-[#121212] text-white shadow-[0_18px_60px_rgba(0,0,0,0.45)]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div>
          <p className="text-sm font-semibold tracking-wide">Comments</p>
          <p className="text-[10px] text-zinc-400">4 comments</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setShowComment(false);
          }}
          className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] font-medium text-zinc-300 transition hover:bg-white/5">
          Close
        </button>
      </div>

      <div className="max-h-[360px] space-y-4 overflow-y-auto px-4 py-4">
        {dummyComments.map((comment) => (
          <div key={comment.id} className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 text-[11px] font-bold text-white">
              {comment.avatar}
            </div>

            <div className="min-w-0 flex-1">
              <div className="rounded-2xl bg-zinc-900 px-3 py-2">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-zinc-100">
                    {comment.user}
                  </span>
                  <span className="text-[10px] text-zinc-500">
                    {comment.time}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-5 text-zinc-200">
                  {comment.text}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10 p-3">
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900 px-3 py-2.5 shadow-inner shadow-black/20">
          <button
            type="button"
            className="text-zinc-400 transition hover:text-white">
            <Smile size={18} />
          </button>

          <input
            type="text"
            placeholder="Add a comment..."
            className="flex-1 bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
          />

          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0095f6] text-white transition hover:bg-[#0084d6]"
            aria-label="Send comment">
            <Send size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommentBox;
