import { getAllLinkForUser } from '@/modules/links/actions'
import LinkForm from '@/modules/links/components/link-form'
import { getCurrentUsername } from '@/modules/profile/actions'
import React from 'react'

const page = async () => {
    const profile = await getCurrentUsername();
    const links = await getAllLinkForUser();
    return (
        <section className='flex flex-col gap-6 px-4 py-6'>
            <LinkForm
                username={profile?.username!}
                bio={profile?.bio!}
                // @ts-ignore
                link={links.data!}
                // @ts-ignore
                socialLinks={profile?.socialLinks!}
            />
        </section>
    )
}

export default page
