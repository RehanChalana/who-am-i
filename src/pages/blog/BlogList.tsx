import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SideBar from "../../components/SideBar";
import TopBar from "../../components/TopBar";
import MobileNav from "../../components/MobileNav";
import spaceBackground from "../../assets/space-background1.png";
import { FaCalendarAlt, FaTag, FaArrowRight } from "react-icons/fa";
import { BsTerminal } from "react-icons/bs";

type BlogMeta = {
    slug: string;
    title: string;
    date: string;
    tags: string[];
    excerpt: string;
};

export default function BlogList() {
    const [blogs, setBlogs] = useState<BlogMeta[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/blogs/manifest.json")
            .then((res) => res.json())
            .then((data: BlogMeta[]) => {
                const sorted = [...data].sort(
                    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
                );
                setBlogs(sorted);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const allTags = [...new Set(blogs.flatMap((b) => b.tags))];

    return (
        <div className="bg-black h-screen flex page-transition">
            <div className="hidden lg:block p-2 pr-0">
                <SideBar />
            </div>

            <div
                className="flex-1 bg-black overflow-auto pb-24 lg:pb-16 bg-space"
                style={{ '--space-bg': `url(${spaceBackground})` } as React.CSSProperties}
            >
                <TopBar />

                <div className="font-mono px-4 sm:px-8 lg:px-12 py-4">
                    <div className="text-green-600 text-sm mb-2">&gt; ls ~/blog</div>
                    <div className="text-green-500 text-3xl sm:text-4xl lg:text-5xl font-bold">
                        BLOG<span className="text-zinc-500">_</span>
                    </div>
                    <div className="text-zinc-400 text-sm sm:text-base mt-2">
                        Thoughts on software engineering, Linux, open source, and things I find interesting.
                    </div>
                </div>

                <div className="px-4 sm:px-8 lg:px-12 pb-6 flex gap-4">
                    {/* Blog posts */}
                    <div className="flex-1 min-w-0 flex flex-col gap-3">
                        {loading ? (
                            <div className="text-green-600 font-mono animate-pulse">
                                Loading posts...
                            </div>
                        ) : blogs.length === 0 ? (
                            <div className="text-zinc-500 font-mono">
                                No posts yet. Check back soon!
                            </div>
                        ) : (
                            blogs.map((blog) => (
                                <Link
                                    key={blog.slug}
                                    to={`/blog/${blog.slug}`}
                                    className="group border-2 border-zinc-800 hover:border-green-600
                                        rounded-lg bg-black/70 transition-all duration-200
                                        hover:shadow-lg hover:shadow-green-600/10"
                                >
                                    <div className="p-4 sm:p-5">
                                        {/* Terminal-style header */}
                                        <div className="flex items-center gap-2 mb-3">
                                            <BsTerminal className="text-green-600 text-sm" />
                                            <span className="text-green-700 text-xs font-mono">
                                                cat {blog.slug}.md
                                            </span>
                                        </div>

                                        <h2 className="text-green-500 group-hover:text-green-400
                                            text-lg sm:text-xl font-bold font-mono transition-colors mb-2">
                                            {blog.title}
                                        </h2>

                                        <p className="text-zinc-400 text-sm leading-relaxed font-mono mb-4 line-clamp-2">
                                            {blog.excerpt}
                                        </p>

                                        {/* Footer with meta info */}
                                        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-zinc-800 group-hover:border-green-900 transition-colors">
                                            <div className="flex flex-wrap items-center gap-3">
                                                <div className="flex items-center gap-1.5 text-zinc-500 text-xs font-mono">
                                                    <FaCalendarAlt className="text-green-700" />
                                                    {new Date(blog.date).toLocaleDateString("en-US", {
                                                        year: "numeric",
                                                        month: "short",
                                                        day: "numeric",
                                                    })}
                                                </div>

                                                <div className="flex flex-wrap gap-1.5">
                                                    {blog.tags.map((tag) => (
                                                        <span
                                                            key={tag}
                                                            className="flex items-center gap-1 border border-zinc-700
                                                                group-hover:border-green-700 group-hover:text-green-400
                                                                text-zinc-500 text-xs font-mono font-semibold
                                                                px-2 py-0.5 rounded transition-colors duration-200"
                                                        >
                                                            <FaTag className="text-[0.5rem]" />
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-1.5 text-zinc-500 group-hover:text-green-500 text-xs font-mono font-semibold transition-colors">
                                                Read more
                                                <FaArrowRight className="text-[0.6rem] group-hover:translate-x-1 transition-transform" />
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))
                        )}
                    </div>

                    {/* Right sidebar info panel */}
                    <div className="hidden xl:flex flex-col gap-3 w-72 shrink-0">
                        {/* Stats */}
                        <div className="border-2 border-zinc-800 rounded-lg p-4 bg-black/70 font-mono">
                            <div className="text-green-600 font-semibold text-sm mb-3">&gt; blog --stats</div>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-zinc-500">Total Posts</span>
                                    <span className="text-green-500 font-bold">{blogs.length}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-zinc-500">Tags</span>
                                    <span className="text-green-500 font-bold">{allTags.length}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-zinc-500">Latest</span>
                                    <span className="text-green-500 font-bold text-xs">
                                        {blogs[0]
                                            ? new Date(blogs[0].date).toLocaleDateString("en-US", {
                                                  month: "short",
                                                  year: "numeric",
                                              })
                                            : "N/A"}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Tags cloud */}
                        <div className="border-2 border-zinc-800 rounded-lg p-4 bg-black/70 font-mono">
                            <div className="text-green-600 font-semibold text-sm mb-3">&gt; cat tags.txt</div>
                            <div className="flex flex-wrap gap-1.5">
                                {allTags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="flex items-center gap-1 border border-zinc-700
                                            hover:border-green-700 hover:text-green-400
                                            text-zinc-500 text-xs font-semibold
                                            px-2 py-1 rounded cursor-pointer transition-colors duration-200"
                                    >
                                        <FaTag className="text-[0.5rem]" />
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <MobileNav />
        </div>
    );
}
