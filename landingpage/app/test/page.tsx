import { BlogList } from "../../components/features/blog"

export default async function TestPage(props: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
    const searchParams = await props.searchParams;
    const page = typeof searchParams.page === 'string' ? parseInt(searchParams.page, 10) : 1;
    
    return (
        <BlogList currentPage={page} />
    )
}