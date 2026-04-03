import S from 'sanity/desk-tool/structure-builder';
import { MdEvent, MdPerson, MdPageview, MdSettings } from 'react-icons/md';

export default () =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Events')
        .icon(MdEvent)
        .child(S.documentTypeList('event').title('Events')),
      S.listItem()
        .title('Speakers')
        .icon(MdPerson)
        .child(S.documentTypeList('speaker').title('Speakers')),
      S.listItem()
        .title('Pages')
        .icon(MdPageview)
        .child(S.documentTypeList('page').title('Pages')),
      S.listItem()
        .title('Site Config')
        .icon(MdSettings)
        .child(S.documentTypeList('siteConfig').title('Site Config')),
      S.divider(),
      S.documentListItem()
        .title('Settings')
        .schemaType('siteConfig')
        .icon(MdSettings)
        .child(S.document().documentId('siteConfig')),
    ]);