import { Project } from '../types';

const STORAGE_KEY = 'lumix_projects';

export const projectStorage = {
  getProjects: (): Project[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveProject: (project: Project): void => {
    const projects = projectStorage.getProjects();
    const index = projects.findIndex(p => p.id === project.id);
    
    if (index > -1) {
      projects[index] = { ...project, updatedAt: Date.now() };
    } else {
      projects.push(project);
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  },

  getProject: (id: string): Project | undefined => {
    return projectStorage.getProjects().find(p => p.id === id);
  },

  deleteProject: (id: string): void => {
    const projects = projectStorage.getProjects().filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }
};
