import { expect, it } from "vitest";
import { Slug } from "./slug";

it('shuld be able to create a new slug from text', () => {
  const slug = Slug.createFromText('Example questions title')

  expect(slug.value).toEqual('example-questions-title')
})