import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { test } from 'node:test'

test('catalog projects have a cover and gallery references that resolve', () => {
  const { projects, projectImages = [] } = JSON.parse(readFileSync(new URL('../db.json', import.meta.url), 'utf8'))
  for (const project of projects) {
    assert.equal(new URL(project.projectUrl).protocol, 'https:', project.id)
    if (project.repositoryUrl) assert.equal(new URL(project.repositoryUrl).protocol, 'https:', project.id)
    const images = project.gallery.map(slide => slide.src)
    assert.ok(images.includes(project.image), project.id)
    assert.equal(new Set(images).size, images.length, project.id)
    for (const slide of project.gallery) {
      assert.ok(slide.label.trim(), project.id)
      if (slide.sourceUrl) assert.equal(new URL(slide.sourceUrl).protocol, 'https:', project.id)
      if (slide.src.startsWith('/api/project-images/')) {
        const uploaded = projectImages.find(image => slide.src === '/api/project-images/' + image.id)
        assert.ok(uploaded, slide.src)
        assert.equal(Buffer.from(uploaded.content, 'base64').toString('ascii', 8, 12), 'WEBP')
      } else if (slide.src.startsWith('/images/')) {
        const file = new URL('../public' + slide.src, import.meta.url)
        assert.ok(existsSync(file), slide.src)
        if (slide.src.endsWith('.webp')) assert.equal(readFileSync(file).toString('ascii', 8, 12), 'WEBP')
      } else {
        assert.equal(new URL(slide.src).protocol, 'https:', slide.src)
      }
    }
  }
})
