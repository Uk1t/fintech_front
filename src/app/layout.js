import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/app/components";
import Footer from "@/app/components/footer";
import {API_URL} from "@/constants";


const ibmPlexMono = IBM_Plex_Mono({
    subsets: ["cyrillic"],
    weight: ["400"]
});

export async function RootLayout({ children }) {
    const linksResponse = await fetch(`${API_URL}/block/header`,{
        cache: 'force-cache',
        next: { revalidate: 3600 }
    });
    const linksData = await linksResponse.json();

    const companyResponse = await fetch(`${API_URL}/company`,{
        cache: 'force-cache',
        next: { revalidate: 3600 }
    });
    const companyData = await companyResponse.json();

    return (
        <html lang="ru">
        <head>
            <meta charSet="UTF-8"/>
            <meta name="description" content="FintechInvest"/>
            <link rel="icon" href="/favicon.svg" type="image/svg+xml"/>
            <title>Fintech</title>
        </head>
        <body className={`${ibmPlexMono.className} bg-main-bg`}>
            <Header links={linksData.sort((a, b) => a.sort - b.sort)} company={companyData[0] || {}} />
            <div className="main_content">
                {children}
            </div>
            <Footer/>
        </body>
        </html>
    );
}

export default RootLayout;