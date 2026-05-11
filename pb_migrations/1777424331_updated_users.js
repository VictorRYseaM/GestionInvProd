/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("_pb_users_auth_")

  // update collection data
  unmarshal({
    "listRule": "@request.auth.data.isAdmin = true",
    "viewRule": "(@request.auth.data.isAdmin = true) || id = @request.auth.id"
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("_pb_users_auth_")

  // update collection data
  unmarshal({
    "listRule": "@request.auth.id != \"\" && @request.auth.data.isAdmin = true",
    "viewRule": "(@request.auth.id != \"\" && @request.auth.data.isAdmin = true) || id = @request.auth.id"
  }, collection)

  return app.save(collection)
})
