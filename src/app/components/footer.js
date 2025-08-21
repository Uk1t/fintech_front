import Link from "next/link";
import Image from "next/image";
import { API_URL } from "@/constants";
import Header from "@/app/components/header";

export async function Footer() {
    // Запросы для получения данных с API
    const [companyRes, linksRes] = await Promise.all([
        fetch(`${API_URL}/company`),
        fetch(`${API_URL}/block/footer`),{
            cache: 'force-cache',
            next: { revalidate: 3600 }}
    ]);

    const company = await companyRes.json();
    const links = await linksRes.json();

    if (!company || company.length === 0) return null;

    return (
        <footer className="footer w-full bg-white-t py-12 ">
            <div className="footer_container container border-main-bg border-b border-t flex justify-between flex-wrap gap-6 max-lg:gap-1 max-lg:border max-lg:flex-col">
                <div className="footer_section flex-1 min-w-[250px] max-lg:border-none">
                    <Link href="/" className="mb-1.5">
                        <Image
                            src="/media/logo_footer.png"
                            width={112}
                            height={48}
                            alt="img"
                            loading="lazy"
                            decoding="async"
                            quality={75}

                        />
                    </Link>
                    <p className="mb-6 text-t2 max-lg:text-t3">
                        Будем рады ответить на ваши вопросы и помочь вашему бизнесу
                    </p>
                    <p className="text-t3 max-lg:hidden">
                        © 2024 «ФинтехИнвест». Все права защищены.
                    </p>
                    <div className="flex flex-col max-lg:hidden text-t3">
                        <Link href="/#">Политика конфиденциальности</Link>
                        <Link href="/privacy">Пользовательское соглашение</Link>
                    </div>
                </div>
                <hr className="lg:hidden" />
                {/* Ссылки */}
                <div className="footer_section flex-1 min-w-[250px] text-a1 bold max-lg:border-none">
                    <div className="grid grid-cols-2 gap-2">
                        {links.map((item, index) => (
                            <Link key={index} href={`#${item.link}`} className="uppercase block bold">
                                {item.name}
                            </Link>
                        ))}
                    </div>
                </div>
                <hr className="lg:hidden" />
                {/* Контактная информация */}
                <div className="footer_section flex-1 min-w-[250px] flex flex-col justify-between max-lg:border-none">
                    <p className="text-t1 max-lg:text-t3 max-lg:pb-2">{company[0].address}</p>
                    <div className="text-t3 flex justify-between max-lg:flex-col">
                        <div className="phone flex flex-col gap-1">
                            <p>Телефон:</p>
                            <a href={`tel:${company[0].phone}`} className="hover:text-purple-b">
                                {company[0].phone}
                            </a>
                        </div>
                        <div className="email flex flex-col gap-1">
                            <p>E-mail:</p>
                            <a href={`mailto:${company[0].email}`} className="hover:text-purple-b">
                                {company[0].email}
                            </a>
                        </div>
                    </div>
                </div>
                <hr className="lg:hidden" />
                {/* Социальные сети */}
                <div className="footer_section max-lg:flex-row flex-1 min-w-[250px] flex flex-col justify-between max-lg:text-t3">
                    <p className={"max-lg:w-1/2"}>Следите за нашими обновлениями в социальных сетях:</p>
                    <div className="footer_section_links flex gap-3">
                        {company[0].facebook && (
                            <Link href={company[0].facebook} className="w-12 h-12 rounded-full">
                                <div className="flex justify-center items-center w-full h-full bg-purple-b text-white-t uppercase rounded-full">
                                    FB
                                </div>
                            </Link>
                        )}
                        {company[0].telegram && (
                            <Link href={company[0].telegram} className="w-12 h-12 rounded-full">
                                <div className="flex justify-center items-center w-full h-full bg-purple-b text-white-t uppercase rounded-full">
                                    TG
                                </div>
                            </Link>
                        )}
                        {company[0].twitter && (
                            <Link href={company[0].twitter} className="w-12 h-12 rounded-full">
                                <div className="flex justify-center items-center w-full h-full bg-purple-b text-white-t uppercase rounded-full">
                                    TW
                                </div>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;