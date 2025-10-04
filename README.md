## **NestJS** CRUD Application for the **users** module 
A simple and well-structured  **NestJS** Application for CURD(create,read,update,delete) operation for Users.

-------------------------------------------------------------------------------------------------------------------------
## Features Of this Applicxation

-create , read , update and delete functionality for user
-Role and group support 
-NestJs architecture
-Authentication, validation, and middleware integration  

## Structure Approach 
src/
|----- common. in this folder we can add enum , validation msg , response msg, constant 
|-----entity table for user schema 
|-----guard in this we can add jwt authentication module and service , guard module or service
|-----module/user in this we will create user.controller.ts, user.service.ts, user.module.ts. 
    |---module/user/dto in this user.dto.ts
    |---module/user/interface in this user.interface.ts if we are using any otherwise u can remove this folder
|-----providers in this we have database provider , or any if we use 
|-----schema for user schema 
|-----app.module.ts
|-----main.ts
|-----routes.ts

-------------------------------------------------------------------------------------------------------------------------
## Predefined Data
 
## Users
 
```ts
`[
  { id: 1, name: "John Doe", roles: ["ADMIN", "PERSONAL"], groups: ["GROUP_1", "GROUP_2"] },
  { id: 2, name: "Grabriel Monroe", roles: ["PERSONAL"], groups: ["GROUP_1", "GROUP_2"] },
  { id: 3, name: "Alex Xavier", roles: ["PERSONAL"], groups: ["GROUP_2"] },
  { id: 4, name: "Jarvis Khan", roles: ["ADMIN", "PERSONAL"], groups: ["GROUP_2"] },
  { id: 5, name: "Martines Polok", roles: ["ADMIN", "PERSONAL"], groups: ["GROUP_1"] },
  { id: 6, name: "Gabriela Wozniak", roles: ["VIEWER", "PERSONAL"], groups: ["GROUP_1"] }
]`

## Groups in User 
["GROUP_1", "GROUP_2"]

## Roles in User 
["ADMIN", "PERSONAL"]

-------------------------------------------------------------------------------------------------------------------------

## For installation and setup 

`git clone https://github.com/<your-username>/<your-repo-name>.git`
`cd <your-repo-name>`

## After installation 
`npm install`

## Create a file named .env in the root directory of your project and add the following content:
`PORT=3000`
`MONGO_URI=mongodb://localhost:27017/nest-crud`

## Run yours application 
`npm run start:dev`

## By default, the server runs on:
`http://localhost:3000`

-------------------------------------------------------------------------------------------------------------------------

##Api End Points 

| Method | Endpoint     | Description       |
| ------ | ------------ | ----------------- |
| GET    | `/users`     | Get all users     |
| GET    | `/users/:id` | Get user by ID    |
| POST   | `/users`     | Create a new user |
| PUT    | `/users/:id` | Update user by ID |
| DELETE | `/users/:id` | Delete user by ID |



## Example for Api Request 

### Create a User using POST method with Endpoint is `/users`

### JSON value is like 

{
  
  "name": "John Doe",
  "roles": ["ADMIN", "PERSONAL"],
  "groups": ["GROUP_1","GROUP_2"]
}

### Response of Api will be like this

{
  "id": 1,
  "name": "John Doe",
  "roles": ["ADMIN", "PERSONAL"],
  "groups": ["GROUP_1"]
}

## DTO validation of User is  
  `name: required, string, maximum characters of 100`
  `roles: required, at least one, should be only from the predefined roles`
  `groups: required, at least one, should be only from the predefined groups`


-------------------------------------------------------------------------------------------------------------------------
## Other Endpoints

## PATCH /users/:id
Partially updates an existing user from the predefined array.

## GET /users
Retrieves all users.

## DELETE /users/:id
Deletes a user from the predefined array.

## /users/managed/:id
Retrieves all users that the user with the given id can manage. 
//Users with the ADMIN role can manage users within their groups.

## Example Responses

GET /users/managed/5

# RETURNS
[
  { id: 1, name: "John Doe", roles: ["ADMIN", "PERSONAL"], groups: ["GROUP_1", "GROUP_2"] },
  { id: 2, name: "Grabriel Monroe", roles: ["PERSONAL"], groups: ["GROUP_1", "GROUP_2"] }
]

GET /users/managed/3

# RETURNS
[]

-------------------------------------------------------------------------------------------------------------------------

## The bonus part extends the core functionality with permissions and role-based access control (RBAC).
Predefined Permissions
["CREATE", "VIEW", "EDIT", "DELETE"]

## Modified Roles with Permissions

[
  { name: "Admin", code: "ADMIN", permissions: ["CREATE", "VIEW", "EDIT", "DELETE"] },
  { name: "Personal", code: "PERSONAL", permissions: [] },
  { name: "Viewer", code: "VIEWER", permissions: ["VIEW"] }
]

##Permission Guard
Develop a Permission Guard that validates whether the user (based on the Authorization header) has permission to perform the requested action.

| Permission | Endpoint            |
| ---------- | ------------------- |
| CREATE     | POST `/users`       |
| VIEW       | GET `/users`        |
| EDIT       | PATCH `/users/:id`  |
| DELETE     | DELETE `/users/:id` |


## Example Requests
Allowed Request – (ADMIN Role with "CREATE" Permission)

`curl --location --request POST 'http://localhost:3000/users' \
--header 'Authorization: 1' \
--data '{
  "name": "Test User",
  "roles": ["PERSONAL"],
  "groups": ["GROUP_1"]
}'`

Not Allowed Request – (VIEWER Role with No "CREATE" Permission)

`curl --location --request POST 'http://localhost:3000/users' \
--header 'Authorization: 6' \
--data '{
  "name": "Test User",
  "roles": ["PERSONAL"],
  "groups": ["GROUP_1"]
}'`

## Response For this
"ERROR: Not allowed to perform action due to insufficient permissions."

Author
Shaveta Singh
Full Stack MEAN Developer
[LinkedIn](https://www.linkedin.com/public-profile/settings) | [GitHub](https://github.com/Shavetaarnav)







