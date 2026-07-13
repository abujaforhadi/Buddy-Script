"use client";

import {
  Bell,
  Bookmark,
  Edit3,
  EyeOff,
  ImageIcon,
  MessageCircle,
  MoreVertical,
  Send,
  Trash2,
} from "lucide-react";

import Image from "next/image";
import { IoIosShareAlt } from "react-icons/io";
import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";

import PostMenuItem from "./PostMenuItem";
import { API_URL } from "@/config/api";

import {
  deletePost,
  incrementCommentCount,
} from "@/redux/features/post/postSlice";

const getTimeAgo = (date) => {
  if (!date) return "";

  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);

  if (seconds < 60) return "Just now";

  const minutes = Math.floor(seconds / 60);

  if (minutes < 60) {
    return `${minutes} min ago`;
  }

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  }

  const days = Math.floor(hours / 24);

  if (days < 30) {
    return `${days} day${days > 1 ? "s" : ""} ago`;
  }

  return new Date(date).toLocaleDateString();
};

export function PostCard({ post, user, toggleLike, getHeaders }) {
  const dispatch = useDispatch();

  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const [commentsLoading, setCommentsLoading] = useState(true);
  const [showMenu, setShowMenu] = useState(false);

  const menuRef = useRef(null);

  const isAuthor = user?.id === post?.author?._id;

  useEffect(() => {
    const fetchComments = async () => {
      try {
        setCommentsLoading(true);

        const response = await fetch(
          `${API_URL}/comments/${post._id}/comments`,
          {
            credentials: "include",
            headers: getHeaders(),
          },
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to fetch comments");
        }

        setComments(result.data?.comments || result.data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setCommentsLoading(false);
      }
    };

    fetchComments();
  }, [post._id]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const addComment = async (e) => {
    e.preventDefault();

    if (!comment.trim()) return;

    try {
      const response = await fetch(`${API_URL}/comments/${post._id}/comments`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          ...getHeaders(),
        },
        body: JSON.stringify({
          text: comment.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Comment failed");
      }

      const newComment = result.data?.comment || result.data;

      setComments((prev) => [newComment, ...prev]);

      dispatch(incrementCommentCount(post._id));

      setComment("");
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDeletePost = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this post?",
    );

    if (!confirmed) return;

    try {
      await dispatch(deletePost(post._id)).unwrap();

      setShowMenu(false);
    } catch (error) {
      alert(error);
    }
  };

  const focusComment = () => {
    document.getElementById(`comment-${post._id}`)?.focus();
  };

  return (
    <article className="mb-5 overflow-visible rounded-[10px] bg-white text-[#112032] transition-colors dark:bg-[#112032] dark:text-white">
      <div className="px-5 pt-7 sm:px-7">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="/assets/images/profile.png"
              alt="Profile"
              width={48}
              height={48}
              className="h-12 w-12 rounded-full object-cover"
            />

            <div>
              <h3 className="text-[18px] font-semibold capitalize text-[#101010] dark:text-white">
                {post.author
                  ? `${post.author.firstName} ${post.author.lastName}`
                  : "User"}
              </h3>

              <p className="mt-1 text-[15px] text-[#999999] dark:text-[#A7B0BE]">
                {getTimeAgo(post.createdAt)} ·{" "}
                <span className="capitalize">{post.visibility}</span>
              </p>
            </div>
          </div>

          <div ref={menuRef} className="relative">
            <button
              type="button"
              onClick={() => setShowMenu((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center text-[#BDBDBD] transition hover:text-[#1890FF] dark:text-[#A7B0BE]"
            >
              <MoreVertical size={26} />
            </button>

            {showMenu && (
              <div className="absolute top-11 right-0 z-50 w-[320px] rounded-[8px] bg-white p-5 shadow-[0_8px_35px_rgba(0,0,0,0.15)] dark:bg-[#112032] dark:shadow-[0_8px_35px_rgba(0,0,0,0.45)]">
                <PostMenuItem
                  icon={<Bookmark size={22} />}
                  text="Save Post"
                  onClick={() => setShowMenu(false)}
                />

                <PostMenuItem
                  icon={<Bell size={22} />}
                  text="Turn On Notification"
                  onClick={() => setShowMenu(false)}
                />

                <PostMenuItem
                  icon={<EyeOff size={22} />}
                  text="Hide"
                  onClick={() => setShowMenu(false)}
                />

                {isAuthor && (
                  <>
                    <PostMenuItem
                      icon={<Edit3 size={22} />}
                      text="Edit Post"
                      onClick={() => setShowMenu(false)}
                    />
                    

                    <PostMenuItem
                      icon={<Trash2 size={22} />}
                      text="Delete Post"
                      onClick={handleDeletePost}
                    />
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {post.text && (
          <p className="mt-6 text-[17px] leading-7 text-[#111111] dark:text-[#F1F5F9]">
            {post.text}
          </p>
        )}

        {post.image?.url && (
          <Image
            src={post.image.url}
            alt="Post"
            width={900}
            height={600}
            unoptimized
            className="mt-6 max-h-[620px] w-full rounded-[8px] object-cover"
          />
        )}
        <div className="flex items-center justify-between py-7">
          <div className="flex -space-x-3">
            {post.likeCount > 0 &&
              [1, 2, 3, 4, 5]
                .slice(0, Math.min(post.likeCount, 5))
                .map((item) => (
                  <Image
                    key={item}
                    src={`/assets/images/people${item > 3 ? 1 : item}.png`}
                    alt="Liked user"
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-full border-2 border-white object-cover dark:border-[#112032]"
                  />
                ))}
          </div>

          <div className="flex gap-6 text-[15px] text-[#8A8A8A] dark:text-[#A7B0BE]">
            <span>
              <strong className="font-medium text-[#222] dark:text-white">
                {post.commentCount || 0}
              </strong>{" "}
              Comment
            </span>

            <span>
              <strong className="font-medium text-[#222] dark:text-white">
                0
              </strong>{" "}
              Share
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 border-y border-[#F1F1F1] bg-[#FCFCFC] transition-colors dark:border-[#26364B] dark:bg-[#112032]">
        <button
          type="button"
          onClick={() => toggleLike(post._id)}
          className={`flex h-[70px] items-center justify-center gap-2 text-[17px] font-medium transition ${
            post.isLiked
              ? "bg-blue-50 text-[#1890FF] dark:bg-[#1B3550]"
              : "text-[#111] hover:bg-blue-50 dark:text-white dark:hover:bg-[#1B3550]"
          }`}
        >
          <span className="text-[22px]">{post.isLiked ? "👍" : "😀"}</span>

          {post.isLiked ? "Unlike" : "Like"}
        </button>

        <button
          type="button"
          onClick={focusComment}
          className="flex h-[70px] items-center justify-center gap-2 text-[17px] font-medium text-[#111] transition hover:bg-blue-50 dark:text-white dark:hover:bg-[#1B3550]"
        >
          <MessageCircle size={23} />
          Comment
        </button>

        <button
          type="button"
          className="flex h-[70px] items-center justify-center gap-2 text-[17px] font-medium text-[#111] transition hover:bg-blue-50 dark:text-white dark:hover:bg-[#1B3550]"
        >
          <IoIosShareAlt size={23} />
          Share
        </button>
      </div>

      <div className="px-5 py-7 sm:px-7">
        <form onSubmit={addComment} className="flex items-center gap-3">
          <Image
            src="/assets/images/profile.png"
            alt="Profile"
            width={42}
            height={42}
            className="h-[42px] w-[42px] rounded-full object-cover"
          />

          <div className="flex h-[58px] flex-1 items-center rounded-full bg-[#F5F5F5] px-5 transition-colors dark:bg-[#232E42]">
            <input
              id={`comment-${post._id}`}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write a comment"
              className="min-w-0 flex-1 bg-transparent text-[17px] text-[#112032] outline-none placeholder:text-[#999] dark:text-white dark:placeholder:text-[#8B95A5]"
            />

            <ImageIcon size={20} className="text-[#999] dark:text-[#A7B0BE]" />

            <button type="submit" className="ml-4 text-[#1890FF]">
              <Send size={19} />
            </button>
          </div>
        </form>

        {commentsLoading && (
          <p className="mt-6 text-sm text-[#999] dark:text-[#A7B0BE]">
            Loading comments...
          </p>
        )}

        {!commentsLoading &&
          comments.map((item) => (
            <div key={item._id} className="mt-7 flex items-start gap-4">
              <Image
                src="/assets/images/comment_img.png"
                alt="Comment user"
                width={46}
                height={46}
                className="h-[46px] w-[46px] rounded-full object-cover"
              />

              <div className="min-w-0 flex-1">
                <div className="rounded-[28px] bg-[#F5F5F5] px-5 py-4 transition-colors dark:bg-[#232E42]">
                  <h4 className="font-semibold capitalize text-[#112032] dark:text-white">
                    {item.author
                      ? `${item.author.firstName} ${item.author.lastName}`
                      : "User"}
                  </h4>

                  <p className="mt-2 text-[15px] text-[#666] dark:text-[#D0D5DD]">
                    {item.text}
                  </p>
                </div>

                <div className="mt-2 flex gap-4 pl-4 text-[13px] text-[#777] dark:text-[#A7B0BE]">
                  <button
                    type="button"
                    className="transition hover:text-[#1890FF]"
                  >
                    Like
                  </button>

                  <button
                    type="button"
                    className="transition hover:text-[#1890FF]"
                  >
                    Reply
                  </button>

                  <span>{getTimeAgo(item.createdAt)}</span>
                </div>
              </div>
            </div>
          ))}
      </div>
    </article>
  );
}
