import type { GitStatus, Project } from '../types'

type SearchableProject = Pick<Project, 'name' | 'path' | 'tags' | 'type'> & {
  git: Pick<GitStatus, 'branch'> | null
}

function normalize(value: string) {
  return value.toLowerCase().replace(/\\/g, '/')
}

export function matchesProjectSearch(project: SearchableProject, query: string) {
  const terms = normalize(query).trim().split(/\s+/)
  const fields = [project.name, project.path, project.type, project.git?.branch ?? '', ...project.tags].map(normalize)
  return terms.every((term) => fields.some((field) => field.includes(term)))
}
