import { defineConfig } from 'sanity';
import { deskTool } from 'sanity/desk';
import schemas from './schemas';

export default defineConfig({
  projectId: 'your_project_id', // Replace with your Sanity project ID
  dataset: 'production', // Replace with your Sanity dataset name
  title: 'User Stories',
  apiVersion: '2023-10-01', // Use a UTC date string
  basePath: '/studio',
  plugins: [deskTool()],
  schema: {
    types: schemas,
  },
});