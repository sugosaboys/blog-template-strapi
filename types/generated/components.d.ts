import type { Schema, Struct } from '@strapi/strapi';

export interface GalleryGallery extends Struct.ComponentSchema {
  collectionName: 'components_gallery_galleries';
  info: {
    displayName: 'Gallery';
  };
  attributes: {
    BigImage: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    link: Schema.Attribute.String;
    ManyImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    Title: Schema.Attribute.String;
  };
}

export interface HeroHeroSection extends Struct.ComponentSchema {
  collectionName: 'components_hero_hero_sections';
  info: {
    displayName: 'HeroSection';
  };
  attributes: {
    HeroImage: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    HeroText: Schema.Attribute.Text;
  };
}

export interface MetaSeoSeo extends Struct.ComponentSchema {
  collectionName: 'components_meta_seo_seos';
  info: {
    displayName: 'seo';
  };
  attributes: {
    description: Schema.Attribute.Text;
    Title: Schema.Attribute.String;
  };
}

export interface NavbarNavlinks extends Struct.ComponentSchema {
  collectionName: 'components_navbar_navlinks';
  info: {
    displayName: 'navlinks';
  };
  attributes: {
    link: Schema.Attribute.String;
    name: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'gallery.gallery': GalleryGallery;
      'hero.hero-section': HeroHeroSection;
      'meta-seo.seo': MetaSeoSeo;
      'navbar.navlinks': NavbarNavlinks;
    }
  }
}
