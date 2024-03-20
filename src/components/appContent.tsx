import { AppBanner } from "./appBanner";
import { AppCarousel } from "./appCarousel";
import { AppGallery } from "./appGallery";
import { AppUpdate } from "./appUpdate";

export const AppContent = () => {

    return (
        <>
            <AppBanner />
            <AppCarousel />
            <AppGallery />
            <AppUpdate />
        </>
    )
}
