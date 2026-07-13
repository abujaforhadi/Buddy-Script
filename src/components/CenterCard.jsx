"use client";

import Image from "next/image";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import StoryCard from "./StoryCard";
import { PostCard } from "./PostCard";

import { createPost, togglePostLike } from "@/redux/features/post/postSlice";
import {
  CalendarDays,
  FileText,
  ImageIcon,
  Pencil,
  Send,
  Video,
} from "lucide-react";
export default function CenterCard() {
  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth.user);

  const { posts, loading, posting } = useSelector((state) => state.posts);

  const [content, setContent] = useState("");
  const [visibility, setVisibility] = useState("public");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const getHeaders = () => {
    const token = localStorage.getItem("accessToken");

    return token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : {};
  };

  const handleImage = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setImage(null);
    setImagePreview("");
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();

    if (!content.trim() && !image) {
      return;
    }

    const formData = new FormData();

    formData.append("text", content.trim());

    formData.append("visibility", visibility);

    if (image) {
      formData.append("image", image);
    }

    try {
      await dispatch(createPost(formData)).unwrap();

      setContent("");
      setVisibility("public");
      removeImage();
    } catch (error) {
      alert(error);
    }
  };

  const handleToggleLike = async (postId) => {
    try {
      await dispatch(togglePostLike(postId)).unwrap();
    } catch (error) {
      console.error("Like error:", error);
    }
  };

  return (
    <section className="lg:col-span-6">

      <div className="mb-4 grid grid-cols-4 gap-4">
        <StoryCard image="/assets/images/grp_ct1.png" name="Your Story" own />

        <StoryCard image="/assets/images/grp_ct2.png" name="Ryan Roslansky" />

        <StoryCard image="/assets/images/grp_ct3.png" name="Ryan Roslansky" />

        <StoryCard image="/assets/images/grp_ct4.png" name="Ryan Roslansky" />
      </div>

      <form
        onSubmit={handleCreatePost}
        className="mb-4 rounded-md bg-white p-6 transition-colors dark:bg-[#0D2134]"
      >
        <div className="flex min-h-[160px] items-start gap-4">
          <Image
            src="/assets/images/profile.png"
            alt="Profile"
            width={48}
            height={48}
            className="h-12 w-12 shrink-0 rounded-full object-cover"
          />

          <div className="flex w-full items-start gap-2">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write something ..."
              rows={3}
              className="w-full resize-none bg-transparent pt-2 text-[18px] font-medium text-[#666] outline-none placeholder:text-[#666] dark:text-[#6B7280] dark:placeholder:text-[#6B7280]"
            />

            <Pencil
              size={25}
              strokeWidth={1.8}
              className="mt-2 shrink-0 text-[#666] dark:text-[#6B7280]"
            />
          </div>
        </div>

        {imagePreview && (
          <div className="relative mb-4">
            <Image
              src={imagePreview}
              alt="Preview"
              width={600}
              height={350}
              unoptimized
              className="max-h-[350px] w-full rounded-md object-cover"
            />

            <button
              type="button"
              onClick={removeImage}
              className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-xl text-white"
            >
              ×
            </button>
          </div>
        )}

        <div className="flex items-center justify-between rounded-md bg-[#F3F8FE] px-5 py-3 dark:bg-[#102B43]">
          <div className="flex items-center gap-7">
            <label className="flex cursor-pointer items-center gap-2 text-[17px] font-medium text-[#666] transition hover:text-[#1890FF] dark:text-[#6B7280] dark:hover:text-[#1890FF]">
              <ImageIcon size={23} strokeWidth={1.7} />

              <span className="hidden md:flex">Photo</span>

              <input
                type="file"
                accept="image/*"
                onChange={handleImage}
                className="hidden"
              />
            </label>
            <button
              type="button"
              className="flex items-center gap-2 text-[17px] font-medium text-[#666] transition hover:text-[#1890FF] dark:text-[#6B7280] dark:hover:text-[#1890FF]"
            >
              <Video size={23} strokeWidth={1.7} />
              <span className="hidden md:flex">Video</span>
            </button>
            <button
              type="button"
              className="flex items-center gap-2 text-[17px] font-medium text-[#666] transition hover:text-[#1890FF] dark:text-[#6B7280] dark:hover:text-[#1890FF]"
            >
              <CalendarDays size={23} strokeWidth={1.7} />
              <span className="hidden md:flex">Event</span>
            </button>
            <button
              type="button"
              className="flex items-center gap-2 text-[17px] font-medium text-[#666] transition hover:text-[#1890FF] dark:text-[#6B7280] dark:hover:text-[#1890FF]"
            >
              <FileText size={23} strokeWidth={1.7} />
              <span className="hidden md:flex">Article</span>
            </button>
          </div>

          <button
            type="submit"
            disabled={posting}
            className="flex min-w-[120px] items-center justify-center gap-2 rounded-md bg-[#1890FF] px-6 py-3 text-[17px] font-semibold text-white transition hover:bg-[#1684E3] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send size={19} strokeWidth={1.7} />

            {posting ? "Posting..." : "Post"}
          </button>
        </div>
      </form>


      {loading ? (
        <div className="rounded-md bg-white p-10 text-center text-[#666] transition-colors dark:bg-[#1D2939] dark:text-[#D0D5DD]">
          Loading posts...
        </div>
      ) : posts.length === 0 ? (
        <div className="rounded-md bg-white p-10 text-center text-[#666] transition-colors dark:bg-[#1D2939] dark:text-[#D0D5DD]">
          No posts found.
        </div>
      ) : (
        posts.map((post) => (
          <PostCard
            key={post._id}
            post={post}
            user={user}
            toggleLike={handleToggleLike}
            getHeaders={getHeaders}
          />
        ))
      )}
    </section>
  );
}
