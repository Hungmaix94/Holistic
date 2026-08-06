import { Metadata } from 'next';
import { BlogList } from "../../components/features/blog"

export async function generateMetadata(): Promise<Metadata> {
    return {
      title: "Blog"
    };
}

export default async function TestPage(props: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
    const searchParams = await props.searchParams;
    const page = typeof searchParams.page === 'string' ? parseInt(searchParams.page, 10) : 1;
    
    return (
        <BlogList currentPage={page} />
    )
}