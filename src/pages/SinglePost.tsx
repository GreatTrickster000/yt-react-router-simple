import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import BackButton from '../components/globals/BackButton'
import { getPostById } from '../utils/usersHelper'
import { PostItemType } from '../types/usertypes'

export default function SinglePost() {

    const params = useParams()
    const [selectedPost, setSelectedPost] = useState<PostItemType>()
    useEffect(() => {

        getPostById(Number(params.id)).then(data => setSelectedPost(data))

    }, [])

    if (!selectedPost) return null
    return (
        <div>
            <div>
                <BackButton type='back' label="Back to Posts" btnColor="warning"/>
            </div>
            <h3>{selectedPost.title}</h3>
            <p>{selectedPost.body}</p>
        </div>
    )
}