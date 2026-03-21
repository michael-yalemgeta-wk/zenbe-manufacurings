import {
  Target,
  Eye,
  Award,
  Clock,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  LatheIcon, MillingIcon, PressIcon, DrillIcon, 
  CornShellerIcon, CandleIcon, DoughMixerIcon, DistillerIcon, 
  FeedChopperIcon, CookStoveIcon, RiceHullerIcon, GearsIcon, 
  SparePartsIcon, ShaftIcon, BoltsIcon, MetalPartsIcon
} from "../components/CustomIcons";
import img1 from "../asset/ለዶሮዎችዎ ምቾትና ለርስዎ ደግሞ የተሳለጠ የሥራ ሂደት በዘመናዊ ዲዛይን የተሰራ የዶሮ መኖሪያ view2.jpg";
import img2 from "../asset/ለዶሮዎችዎ ምቾትና ለርስዎ ደግሞ የተሳለጠ የሥራ ሂደት በዘመናዊ ዲዛይን የተሰራ የዶሮ መኖሪያ.jpg";
import img3 from "../asset/በተለያዩ መጠኖች ሻማዎችን ለማምረት የሚያስችል ከጠንካራ ብረት የተሰራና ለረጅም ጊዜ የሚያገለግል አስተማማኝ ማሽን.jpg";
import img4 from "../asset/በአንድ ማሽን ብዙ ስራ! ጎመን ዘር፣ ቡና፣ በቆሎ እና ሌሎች እህሎችን በፍጥነት እና በጥራት ይፈጫል።.jpg";
import img5 from "../asset/ይህ የሽንኩርት መፍጫ ማሽን ሽንኩርትን በአጭር ጊዜና በጥራት በመፍጨት 1.jpg";
import img6 from "../asset/ይህ የሽንኩርት መፍጫ ማሽን ሽንኩርትን በአጭር ጊዜና በጥራት በመፍጨት 2.jpg";
import homeVideo from "../asset/ይህ የሽንኩርት መፍጫ ማሽን ሽንኩርትን በአጭር ጊዜና በጥራት በመፍጨት video.mp4";

// ─── Company Info ────────────────────────────────────────────────
export const companyInfo = {
  phone: "+251 918 353 873",
  phoneRaw: "+251918353873",
  email: "zenebetorno@gmail.com",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62236.41338818462!2d37.3503!3d11.5936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164326430e405b39%3A0x5c4d0498e495cc6f!2sBahir%20Dar!5e0!3m2!1sen!2set!4v1700000000000",
};

// ─── Navigation ──────────────────────────────────────────────────
export const navLinks = [
  { key: "nav.home", path: "/" },
  { key: "nav.about", path: "/about" },
  { key: "nav.products", path: "/products" },
  { key: "nav.gallery", path: "/gallery" },
  { key: "nav.contact", path: "/contact" },
];

// ─── Hero Video ──────────────────────────────────────────────────
export const heroVideoUrl = homeVideo;

// ─── Social Links (placeholder for future) ───────────────────────
export const socialLinks = {
  facebook: "",
  telegram: "",
  tiktok: "https://www.tiktok.com/@zenebetorno",
};

// ─── Home Page: Featured Products ────────────────────────────────
export const homeProducts: {
  titleKey: string;
  descKey: string;
  icon: any;
}[] = [
  { titleKey: "home.product1.title", descKey: "home.product1.desc", icon: SparePartsIcon },
  {
    titleKey: "home.product2.title",
    descKey: "home.product2.desc",
    icon: ShaftIcon,
  },
  {
    titleKey: "home.product3.title",
    descKey: "home.product3.desc",
    icon: BoltsIcon,
  },
  { titleKey: "home.product4.title", descKey: "home.product4.desc", icon: MetalPartsIcon },
];

// ─── Home Page: Why Choose Us ────────────────────────────────────
export const whyUsItems = [
  { titleKey: "home.why1.title", descKey: "home.why1.desc" },
  { titleKey: "home.why2.title", descKey: "home.why2.desc" },
  { titleKey: "home.why3.title", descKey: "home.why3.desc" },
  { titleKey: "home.why4.title", descKey: "home.why4.desc" },
];

// ─── Products Page ───────────────────────────────────────────────
export const products: {
  titleKey: string;
  descKey: string;
  category: string;
  icon: any;
  materials: string;
}[] = [
  // Workshop Machines
  {
    titleKey: "products.lathe.title",
    descKey: "products.lathe.desc",
    category: "machines",
    icon: LatheIcon,
    materials: "Industrial Grade Steel",
  },
  {
    titleKey: "products.milling.title",
    descKey: "products.milling.desc",
    category: "machines",
    icon: MillingIcon,
    materials: "Industrial Grade Steel",
  },
  {
    titleKey: "products.press.title",
    descKey: "products.press.desc",
    category: "machines",
    icon: PressIcon,
    materials: "Industrial Grade Steel",
  },
  {
    titleKey: "products.drill.title",
    descKey: "products.drill.desc",
    category: "machines",
    icon: DrillIcon,
    materials: "Industrial Grade Steel",
  },

  // Fabricated Products
  {
    titleKey: "products.cornSheller.title",
    descKey: "products.cornSheller.desc",
    category: "products",
    icon: CornShellerIcon,
    materials: "Steel, Iron",
  },
  {
    titleKey: "products.candleMachine.title",
    descKey: "products.candleMachine.desc",
    category: "products",
    icon: CandleIcon,
    materials: "Steel, Aluminum",
  },
  {
    titleKey: "products.doughMixer.title",
    descKey: "products.doughMixer.desc",
    category: "products",
    icon: DoughMixerIcon,
    materials: "Stainless Steel",
  },
  {
    titleKey: "products.arekiDistiller.title",
    descKey: "products.arekiDistiller.desc",
    category: "products",
    icon: DistillerIcon,
    materials: "Copper, Steel",
  },
  {
    titleKey: "products.feedChopper.title",
    descKey: "products.feedChopper.desc",
    category: "products",
    icon: FeedChopperIcon,
    materials: "Steel, Iron",
  },
  {
    titleKey: "products.cookStove.title",
    descKey: "products.cookStove.desc",
    category: "products",
    icon: CookStoveIcon,
    materials: "Steel, Clay",
  },
  {
    titleKey: "products.riceHuller.title",
    descKey: "products.riceHuller.desc",
    category: "products",
    icon: RiceHullerIcon,
    materials: "Steel, Iron",
  },

  // Machine Gears
  {
    titleKey: "products.gears.title",
    descKey: "products.gears.desc",
    category: "gears",
    icon: GearsIcon,
    materials: "Steel, Alloy",
  },

  // Spare Parts
  {
    titleKey: "products.spareparts.title",
    descKey: "products.spareparts.desc",
    category: "spareparts",
    icon: SparePartsIcon,
    materials: "Various Metals",
  },
];

export const productCategories = [
  { id: "all", key: "products.cat.all" },
  { id: "machines", key: "products.cat.machines" },
  { id: "products", key: "products.cat.products" },
  { id: "gears", key: "products.cat.gears" },
  { id: "spareparts", key: "products.cat.spareparts" },
];

// ─── Gallery Images ──────────────────────────────────────────────
export const galleryImages = [
  {
    src: img1,
    alt: "የዶሮ መኖሪያ (Chicken House)",
    captionKey: "gallery.new.img1",
    descKey: "gallery.new.img1.desc",
    caption: "የዶሮ መኖሪያ",
    description: "ለዶሮዎችዎ ምቾትና ለርስዎ ደግሞ የተሳለጠ የሥራ ሂደት በዘመናዊ ዲዛይን የተሰራ የዶሮ መኖሪያ።",
  },
  {
    src: img2,
    alt: "የዶሮ መኖሪያ 2 (Chicken House 2)",
    captionKey: "gallery.new.img2",
    descKey: "gallery.new.img2.desc",
    caption: "የዶሮ መኖሪያ 2",
    description: "ለዶሮዎችዎ ምቾትና ለርስዎ ደግሞ የተሳለጠ የሥራ ሂደት በዘመናዊ ዲዛይን የተሰራ የዶሮ መኖሪያ።",
  },
  {
    src: img3,
    alt: "የሻማ ማሽን (Candle Machine)",
    captionKey: "gallery.new.img3",
    descKey: "gallery.new.img3.desc",
    caption: "የሻማ መሥሪያ ማሽን",
    description: "በተለያዩ መጠኖች ሻማዎችን ለማምረት የሚያስችል ከጠንካራ ብረት የተሰራና ለረጅም ጊዜ የሚያገለግል አስተማማኝ ማሽን።",
  },
  {
    src: img4,
    alt: "የእህል መፍጫ (Grain Mill)",
    captionKey: "gallery.new.img4",
    descKey: "gallery.new.img4.desc",
    caption: "የእህል መፍጫ",
    description: "በአንድ ማሽን ብዙ ስራ! ጎመን ዘር፣ ቡና፣ በቆሎ እና ሌሎች እህሎችን በፍጥነት እና በጥራት ይፈጫል።",
  },
  {
    src: img5,
    alt: "የሽንኩርት መፍጫ (Onion Grinder)",
    captionKey: "gallery.new.img5",
    descKey: "gallery.new.img5.desc",
    caption: "የሽንኩርት መፍጫ 1",
    description: "ይህ የሽንኩርት መፍጫ ማሽን ሽንኩርትን በአጭር ጊዜና በጥራት ይፈጫል።",
  },
  {
    src: img6,
    alt: "የሽንኩርት መፍጫ 2 (Onion Grinder 2)",
    captionKey: "gallery.new.img6",
    descKey: "gallery.new.img6.desc",
    caption: "የሽንኩርት መፍጫ 2",
    description: "ይህ የሽንኩርት መፍጫ ማሽን ሽንኩርትን በአጭር ጊዜና በጥራት ይፈጫል።",
  },
];

// ─── About Page: Capabilities ────────────────────────────────────
export const aboutCapabilities: {
  icon: LucideIcon;
  titleKey: string;
  descKey: string;
}[] = [
  { icon: Award, titleKey: "about.cap1.title", descKey: "about.cap1.desc" },
  { icon: Clock, titleKey: "about.cap2.title", descKey: "about.cap2.desc" },
  { icon: Target, titleKey: "about.cap3.title", descKey: "about.cap3.desc" },
  { icon: Eye, titleKey: "about.cap4.title", descKey: "about.cap4.desc" },
];
