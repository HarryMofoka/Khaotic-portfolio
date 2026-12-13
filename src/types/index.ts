export interface Credit {
    role: string;
    name: string;
}

export interface GalleryItem {
    src: string;
    caption: string;
}

export interface Project {
    title: string;
    subtitle: string;
    category: string;
    techDetails: string;
    cardImage: string;
    modalImage: string;
    description: string;
    credits: Credit[];
    techSpecs: string[];
    galleryImages: GalleryItem[];
    repoUrl: string;
    liveUrl?: string;
    rotation: string;
    hoverVideo?: string;
}
