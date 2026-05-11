/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("_pb_users_auth_")

  // update collection data
  unmarshal({
    "createRule": "",
    "deleteRule": "",
    "listRule": "",
    "updateRule": "",
    "viewRule": ""
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("_pb_users_auth_")

  // update collection data
  unmarshal({
    "createRule": "@request.auth.data.isAdmin = true",
    "deleteRule": "@request.auth.data.isAdmin = true",
    "listRule": "@request.auth.data.isAdmin = true",
    "updateRule": "@request.auth.data.isAdmin = true || id = @request.auth.id",
    "viewRule": "(@request.auth.data.isAdmin = true) || id = @request.auth.id"
  }, collection)

  return app.save(collection)
})
