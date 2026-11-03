
type Service = {
  usluge: string;
  title: string;
  titleDesc: string;
  subTitle: string;
  description: string;
  image: string;
  heroImg: string;
  heroImgMob: string;
  alt: string;
  icon: string;
  badges: string[];
  gallery: string[];
  video: string;
};

export const services: Service[] = [
  {
    usluge: "dubinsko-ciscenje-namjestaja-zagreb",
    title: "Dubinsko čišćenje kauča i namještaja",
    titleDesc: "Dubinsko čišćenje svih tkaninastih površina u Zagrebu, Zaprešiću, Samoboru i okolici",
    subTitle: "Dubinsko čišćenje prljavštine, mrlja i neugodnih mirisa",
    description:
      "Profesionalno dubinsko čišćenje kutnih garnitura, trosjeda, fotelja, tepiha, madraca, auto-sjedala i svih vrsta tapeciranog namještaja. Specijalizirani smo za dubinsko pranje i čišćenje tapeciranih površina, uklanjanje tvrdokornih mrlja, neugodnih mirisa, grinja, bakterija i alergena. Koristimo profesionalnu opremu i visokokvalitetna sredstva za čišćenje kako bismo vašem namještaju vratili svježinu, čistoću i uredan izgled. Nudimo kvalitetno, temeljito i pouzdano dubinsko čišćenje uz individualan pristup svakom klijentu. Zatražite ponudu za dubinsko čišćenje i osigurajte higijenski čist i osvježen prostor!",
    image: "/photos/dubinsko-ciscenje-namjestaja-zagreb-zapresic.webp",
    heroImg: "/photos/dubsinko-ciscenje-zagreb.webp",
    heroImgMob: "/photos/dubinsko-ciscenje-namjestaja.webp",
    alt: "Dubinsko čišćenje tapeciranog namještaja Zagreb, Zaprešić, Samobor",
    icon: "couch",
    badges: ["Eco-friendly", "Kvalitetno"],
    gallery: [],
    video: ""
  },
  {
    usluge: "ciscenje-stubista-zagreb",
    title: "Čišćenje stubišta zgrada Zagreb, Samobor i okolica",
    titleDesc: "Profesionalno čišćenje i održavanje stubišta zgrada u Zagrebu, Zaprešiću i okolici.",
    subTitle: "Redovito čišćenje za uredna, sigurna i čista stubišta",
    description:
      "Čišćenje stubišta, rukohvata, prozora i zajedničkih prostora uključuje čišćenje svih površina, uklanjanje prašine i mrlja te redovitu dezinfekciju kontaktnih mjesta. Naš tim osigurava uredne, higijenski i sigurne zajedničke prostore prilagođene potrebama stanara i korisnika.",
    image: "/photos/ciscenje-stambenog-stubista-zapresic.webp",
    heroImg: "/photos/ciscenje-stambenog-stubista-zagreb.webp",
    heroImgMob: "/photos/ciscenje-stambenog-stubista-zagreb.webp",
    alt: "Održavanje i čišćenje stambenih stubišta i prostorija Zagreb, Zaprešić, Samobor",
    icon: "leaf",
    badges: ["Periodično", "Profesionalno"],
    gallery: [],
    video: ""
  },
  {
    usluge: "ciscenje-ureda-zagreb",
    title: "Čišćenje i održavanje poslovnih prostora i ureda u Zagrebu i okolici",
    titleDesc: "Profesionalno čišćenje poslovnih prosotra i ureda",
    subTitle: "Uredni i higijenski radni prostori za bolji dojam i produktivnost",
    description:
      "Redovito čišćenje i održavanje uredskih prostora uključuje detaljno usisavanje i pranje podova, brisanje prašine s radnih površina, stolica, ormara i uredske opreme, čišćenje i dezinfekciju tipkovnica, telefona i drugih često korištenih predmeta, te higijensko održavanje kuhinjskih i sanitarnih prostora. Posebna pažnja posvećuje se dezinfekciji površina visokog kontakta kako bi se osigurala čista, uredna i sigurna radna sredina za sve zaposlenike.",
    image: "/photos/ciscenje-ureda-zapresic-zagreb.webp",
    heroImg: "/photos/ciscenje-ureda-zapresic-zagreb.webp",
    heroImgMob: "/photos/ciscenje-ureda-zapresic-zagreb.webp",
    alt: "Profesionalno čišćenje poslovnih ureda Zagreb, Zaprešić, Samobor",
    icon: "broom",
    badges: ["Periodično", "Profesionalno"],
    gallery: [],
    video: ""
  },
  {
    usluge: "kosnja-trave-zapresic",
    title: "Održavanje zelenih površina u Zagrebu i okolici",
    titleDesc: "Košnja travnjaka na području Zagreba, zaprešića i okolice",
    subTitle: "Redovita njega i uređenje travnjaka, vrtova i okućnica",
    description:
      "Redovito održavanje travnjaka i okućnice uključuje košnju trave, orezivanje grmlja i živica, te uklanjanje lišća i otpada s površina. Posebna pažnja posvećuje se njegovanju biljaka, pravovremenom zalijevanju i prihrani tla, kako bi travnjaci i vrtne površine ostali zdravi i uredni tijekom cijele godine. Cjelokupna briga o okućnici osigurava estetski ugodan izgled, urednost i funkcionalnost svih zelenih površina, prilagođeno sezonskim potrebama i klimatskim uvjetima.",
    image: "/photos/kosnja-trave-zagreb.webp",
    heroImg: "/photos/kosnja-trave-zagreb.webp",
    heroImgMob: "/photos/kosnja-trave-zagreb.webp",
    alt: "Održavanje zelenih površina, košnja trave, obrezivanje Zagreb, Zaprešić, Samobor",
    icon: "leaf",
    badges: ["Sezonsko", "Brzo"],
    gallery: [],
    video: ""
  },
  {
    usluge: "dubinsko-automobila-zagreb",
    title: "Dubinsko čišćenje automobila Zagreb i okolica",
    titleDesc: "Dubinsko čišćenje sjedista i auto tepiha",
    subTitle: "Detaljno čišćenje unutrašnjosti za osjećaj novog automobila",
    description:
      "Profesionalno dubinsko pranje sjedala, tapeciranih površina i svih vrsta podnih obloga u vozilu, uključujući detaljno uklanjanje prašine, mrlja i nečistoća iz teško dostupnih dijelova. Ovaj tretman osigurava dugotrajan osjećaj čistoće, svježinu u unutrašnjosti automobila. Posebna pažnja posvećuje se očuvanju materijala, pravilnoj dezinfekciji i korištenju kvalitetnih sredstava koja čuvaju boje i teksture unutrašnjosti.",
    image: "/photos/dubinsko-ciscenje-automobila.webp",
    heroImg: "/photos/dubinsko-ciscenje-automobila.webp",
    heroImgMob: "/photos/dubinsko-ciscenje-automobila.webp",
    alt: "Dubinkso i kemijsko čišćenje automobila Zagreb, Zaprešić, Samobor",
    icon: "broom",
    badges: ["Temeljito", "Profesionalno"],
    gallery: [],
    video: ""
  },
{
    usluge: "ciscenje-radijatora-zagreb",
    title: "Čišćenje radijatora Zagreb i okolica",
    titleDesc: "Čišćenje i dezinfekcija radijatora Zagreb, Zaprešić, Samobor i okolica",
    subTitle: "Uklanjanje prašine i bakterija iz radijatora",
    description:
      "Profesionalno čišćenje radijatora uključuje uklanjanje prašine, prljavštine i neugodnih naslaga koje se nakupljaju između rešetki i unutar radijatora. Postupak se provodi pažljivo, često uz korištenje vruće pare i odgovarajućih sredstava, kako bi se osigurala učinkovita dezinfekcija i uklanjanje bakterija. Redovito čišćenje radijatora poboljšava cirkulaciju zraka, povećava učinkovitost grijanja i doprinosi zdravijem i higijenski čistom prostoru.",
    image: "/photos/radijatori-ciscenje-zagreb.webp",
    heroImg: "/photos/ciscenje-radijatora-zagreb-zapresic.webp",
    heroImgMob: "/photos/ciscenje-dezinfekcija-klime-radijatora.webp",
    alt: "Čišćenje i dezinfekcija radijatora Zagreb, Zaprešić, Samobor",
    icon: "couch",
    badges: ["Učinkovito", "Dezinfekcija"],
    gallery: [],
    video: ""
  }
];