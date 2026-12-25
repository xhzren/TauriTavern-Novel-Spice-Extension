import type { CreatorFeatureModule } from '../types';
import { createNovelSpiceController } from './controller';
import NovelSpiceView from './components/NovelSpiceView.vue';

export const novelSpiceFeatureModule: CreatorFeatureModule = {
    id: 'novel-spice',
    area: 'novel',
    titleKey: 'novelSpice.title',
    descriptionKey: 'novelSpice.featureDesc',
    order: 10,
    capabilities: ['layout', 'extension.store', 'ai'],
    defaultEnabled: true,
    component: NovelSpiceView,
    createController(context) {
        return createNovelSpiceController(context);
    },
};
