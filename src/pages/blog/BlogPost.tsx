import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import SideBar from "../../components/SideBar";
import TopBar from "../../components/TopBar";
import MobileNav from "../../components/MobileNav";
import spaceBackground from "../../assets/space-background1.png";
import { FaArrowLeft, FaCalendarAlt, FaTag } from "react-icons/fa";

type BlogMeta = {
    slug: string;
    title: string;
    date: string;
    tags: string[];
    excerpt: string;
};

export default function BlogPost() {
    const { slug } = useParams<{ slug: string }>();
    const [content, setContent] = useState("");
    const [meta, setMeta] = useState<BlogMeta | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!slug) return;

        Promise.all([
            fetch("/blogs/manifest.json").then((r) => r.json()),
            fetch(`/blogs/${slug}.md`).then((r) => {
                if (!r.ok) throw new Error("Not found");
                return r.text();
            }),
        ])
            .then(([manifest, md]: [BlogMeta[], string]) => {
                const found = manifest.find((b: BlogMeta) => b.slug === slug);
                setMeta(found || null);
                setContent(md);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [slug]);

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

                <div className="px-4 sm:px-8 lg:px-12 py-4 max-w-4xl mx-auto">
                    {/* Back link */}
                    <Link
                        to="/blog"
                        className="inline-flex items-center gap-2 text-green-600 hover:text-green-400
                            font-mono text-sm mb-4 transition-colors"
                    >
                        <FaArrowLeft />
                        cd ../blog
                    </Link>

                    {loading ? (
                        <div className="text-green-600 font-mono animate-pulse">
                            Loading post...
                        </div>
                    ) : !content ? (
                        <div className="text-red-500 font-mono">
                            [ERROR] Post not found: {slug}
                        </div>
                    ) : (
                        <>
                            {/* Post meta */}
                            {meta && (
                                <div className="mb-6">
                                    <div className="flex flex-wrap items-center gap-3 mt-2">
                                        <div className="flex items-center gap-1.5 text-zinc-500 text-xs font-mono">
                                            <FaCalendarAlt className="text-green-700" />
                                            {new Date(meta.date).toLocaleDateString("en-US", {
                                                year: "numeric",
                                                month: "long",
                                                day: "numeric",
                                            })}
                                        </div>
                                        <div className="flex flex-wrap gap-1.5">
                                            {meta.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="flex items-center gap-1 border border-green-800
                                                        text-green-500 text-xs font-mono font-semibold
                                                        px-2 py-0.5 rounded"
                                                >
                                                    <FaTag className="text-[0.5rem]" />
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Markdown content */}
                            <article className="blog-content font-mono">
                                <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
                                    {content}
                                </ReactMarkdown>
                            </article>
                        </>
                    )}
                </div>
            </div>

            <MobileNav />
        </div>
    );
}
