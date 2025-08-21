import { ReactLenis } from 'lenis/react';
import {
    TopScreen, Peculiarities, FullSlider, OurNumbers, TargetAudience, HowItWork,
    Contact, About, Team, Faq, Case, Reviews, Directions
} from "@/app/components";
import { API_URL } from "@/constants";

async function fetchContent() {
    const response = await fetch(`${API_URL}/block/all`,{
        cache: 'force-cache',
        next: { revalidate: 3600 }});
    return response.json();
}

export default async function Home() {
    const content = await fetchContent();
    const filteredContent = content.filter(item => item.show);

    return (
        <ReactLenis root options={{ smoothWheel: true, duration: 2 }}>
            {filteredContent.map((item) => {
                switch (item.link) {
                    case 'main':
                        return <TopScreen key={item.id} content={item.content[0]} link={item.link} />;
                    case 'features':
                        return <Peculiarities slides={item.slides} content={item.content[0]} key={item.id} link={item.link} activeAnchor={item.link} />;
                    case 'principles':
                        return <FullSlider key={item.id} link={item.link} activeAnchor={item.link} />;
                    case 'digits':
                        return <OurNumbers key={item.id} link={item.link} />;
                    case 'audition':
                        return <TargetAudience content={item.content[0]} key={item.id} link={item.link} />;
                    case 'stages':
                        return <HowItWork slides={item.slides} content={item.content[0]} key={item.id} link={item.link} activeAnchor={item.link} />;
                    case 'directions':
                        return <Directions slides={item.slides} content={item.content[0]} key={item.id} link={item.link} activeAnchor={item.link} />;
                    case 'reviews':
                        return <Reviews content={item.content[0]} key={item.id} link={item.link} activeAnchor={item.link} />;
                    case 'case':
                        return <Case content={item.content[0]} key={item.id} link={item.link} activeAnchor={item.link} />;
                    case 'team':
                        return <Team key={item.id} link={item.link} />;
                    case 'about':
                        return <About content={item.content[0]} key={item.id} link={item.link} activeAnchor={item.link} />;
                    case 'faq':
                        return <Faq content={item.content[0]} key={item.id} link={item.link} />;
                    case 'contacts':
                        return <Contact content={item.content[0]} key={item.id} link={item.link} activeAnchor={item.link} />;
                    default:
                        return null;
                }
            })}
        </ReactLenis>
    );
}
