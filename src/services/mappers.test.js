import assert from "node:assert/strict";
import test from "node:test";
import { asList, asRecord, fromProduct, fromUser, toProduct, toUser } from "./mappers.js";

test("user record maps to UI shape and back", () => {
  const user = toUser({
    id: 7,
    firstname: "سارا",
    lastname: "محمدی",
    username: "sara",
    email: "sara@example.com",
    age: 28,
    city: "تهران",
  });
  assert.equal(user.fullName, "سارا محمدی");
  assert.equal(user.userName, "sara");
  assert.deepEqual(fromUser({ ...user, age: "29" }), {
    firstname: "سارا",
    lastname: "محمدی",
    username: "sara",
    email: "sara@example.com",
    age: 29,
    city: "تهران",
  });
});

test("product record maps with client-side extras and back", () => {
  const product = toProduct(
    { id: 3, title: "گوشی", price: "1000", entity: "5", isPublished: 1, description: "توضیح" },
    { img: "data:image/webp;base64,x", seo: { slug: "phone" } }
  );
  assert.equal(product.price, 1000);
  assert.equal(product.isPublished, true);
  assert.equal(product.img, "data:image/webp;base64,x");
  assert.deepEqual(fromProduct(product), {
    title: "گوشی",
    price: 1000,
    isPublished: true,
    description: "توضیح",
    entity: 5,
  });
});

test("list/record unwrapping tolerates wrapped responses", () => {
  assert.deepEqual(asList([{ id: 1 }]), [{ id: 1 }]);
  assert.deepEqual(asList({ data: [{ id: 2 }] }), [{ id: 2 }]);
  assert.deepEqual(asList({ message: "ok" }), []);
  assert.equal(asRecord({ id: 4 }).id, 4);
  assert.equal(asRecord({ data: { id: 5 } }).id, 5);
  assert.equal(asRecord({ message: "created" }), null);
});
