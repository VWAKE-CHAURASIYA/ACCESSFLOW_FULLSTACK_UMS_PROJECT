using Microsoft.AspNetCore.DataProtection;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Internal;
using Microsoft.IdentityModel.Tokens;
using System.Data;
using System.IdentityModel.Tokens.Jwt;
using System.Runtime.Intrinsics.X86;
using System.Security.Claims;
using System.Text;
using UserManagementSystem.Core.Constants;
using UserManagementSystem.Core.Dtos.Auth;
using UserManagementSystem.Core.Dtos.General;
using UserManagementSystem.Core.Entities;
using UserManagementSystem.Core.Interfaces;

namespace UserManagementSystem.Core.Services
{
    //STEP 31: INHERITING THE IAUTHSERVICE INTERFACE, AND DEFINE THE IMPLEMENTATION OF THE METHODS + [REGISTER BOTH: IAUTHSERVICE, AUTHSERVICE ON PROGRAM.CS FILE]
    public class AuthService : IAuthService
    {
        private readonly ILogService logService;          //WE WANT THIS, TO KNOW ABOUT LOG INFO.
        private readonly IConfiguration configuration;   //WE WANT THIS, BECAUSE WE NEED TO ACCESS [APPSETTING.JSON] FOR PERFORMING CONFIGURATION:
        private readonly RoleManager<IdentityRole> roleManager;     //THIS IS MAIN, AS WE DECIDE THE ROLE.
        private readonly UserManager<ApplicationUser> userManager;

        //AS USUAL, WE NEED SOME SERVICES WHICH WE CONSUME USING DI, TO WORK WITH IT: 
        public AuthService(ILogService logService, IConfiguration configuration, UserManager<ApplicationUser> userManager, RoleManager<IdentityRole> roleManager)
        {
            this.logService = logService;
            this.configuration = configuration;
            this.roleManager = roleManager;
            this.userManager = userManager;
        }




        public async Task<GeneralServiceResponseDto> SeedRolesAsync()
        {
            bool isOwnerRoleExists = await roleManager.RoleExistsAsync(StaticUserRoles.OWNER);
            bool isAdminRoleExists = await roleManager.RoleExistsAsync(StaticUserRoles.ADMIN);
            bool isManagerRoleExists = await roleManager.RoleExistsAsync(StaticUserRoles.MANAGER);
            bool isUserRoleExists = await roleManager.RoleExistsAsync(StaticUserRoles.USER);

            //NOW VALIDATITING: 
            if (isOwnerRoleExists && isAdminRoleExists && isManagerRoleExists && isUserRoleExists)
            {
                return new GeneralServiceResponseDto()
                {
                    StatusCode = 200,
                    IsSucceed = true,
                    Message = "Role Seeding is Already Done..."
                };
            }

            //IF NEW, WE NEED TO CREATE: 
            await roleManager.CreateAsync(new IdentityRole(StaticUserRoles.OWNER));
            await roleManager.CreateAsync(new IdentityRole(StaticUserRoles.ADMIN));
            await roleManager.CreateAsync(new IdentityRole(StaticUserRoles.MANAGER));
            await roleManager.CreateAsync(new IdentityRole(StaticUserRoles.USER));
            return new GeneralServiceResponseDto()
            {
                StatusCode = 201,  //CREATION CODE
                IsSucceed = true,
                Message = "Role Seeding Done Successfully...",
            };
        }

        public async Task<GeneralServiceResponseDto> RegisterAsync(RegisterDto registerDto)
        {
            //FIRST WE NEED TO VALIDATE, WEATHER THE USER IS ALREADY EXISTING OR NOT: 
            //IF ALREADY EXIST: 
            var isExistingUser = await userManager.FindByNameAsync(registerDto.UserName);  //WE NEED TO CHECK THE 'CONTROLLER DATA' WITH THE DTO'S  
            if (isExistingUser is not null)
            {
                return new GeneralServiceResponseDto()
                {
                    StatusCode = 409,  //DUPLICATION CODE
                    IsSucceed = false,
                    Message = "UserName Already Exists...", //USERNAME ALREADY EXIST ON DATABASE. 
                };
            }
            //IF THERE IS A NEW USER, WE NEED TO REGISTER THE USER USING APPLICATION USER CLASS, BY CREATING ITS OBJECT: 
            ApplicationUser newUser = new ApplicationUser()
            {
                FirstName = registerDto.FirstName,   //HERE WE ARE MAPPING THE VARIABLE WITH THE VALUES.
                LastName = registerDto.LastName,
                Email = registerDto.Email,
                CreatedAt = DateTime.Now,
                UserName = registerDto.UserName,
                Address = registerDto.Address,
                SecurityStamp = Guid.NewGuid().ToString()
            };

            //NOW ADD THE "NEW USER" TO OUR DATABASE: 
            var createdUserResult = await userManager.CreateAsync(newUser, registerDto.Password); //HERE WE NEED TO PASS, THE USERNAME AND THE PASSWORD[WHICH IS HASSHED PASSWORD, HANDLED BY USING IDENTITY, WHICH STORED IN DATABASE AS HASHED PASSWORD]

            //IF THERE ANY ERROR:
            if (!createdUserResult.Succeeded)
            {
                var errorString = "User Creation Failed Because of : ";

                foreach (var error in createdUserResult.Errors)
                {
                    errorString += "#" + error.Description;
                }
                return new GeneralServiceResponseDto()
                {
                    IsSucceed = false,
                    StatusCode = 400, //FOR BAD REQUEST
                    Message = errorString,
                };
            };


            // IN GENERAL: I HAVE TO ADD : A DEFAULT VALUE TO ALL ROLE AS USER: 
            var roleResult = await userManager.AddToRoleAsync(newUser, StaticUserRoles.USER);
            if(!roleResult.Succeeded)
            {
                var errors = string.Join(",", roleResult.Errors.Select(e => e.Description));
                return new GeneralServiceResponseDto()
                {
                    IsSucceed = false,
                    StatusCode = 400,
                    Message = errors
                };
            }
            await logService.SaveNewLog(newUser.UserName, "Registered To Website");

            return new GeneralServiceResponseDto()
            {
                IsSucceed = true,
                StatusCode = 201, //FOR CREATION
                Message = "User CREATED Successfully...",
            };

        }

        public async Task<LoginServiceResponseDto?> LoginAsync(LoginDto loginDto)

        {
            // FIND 'USER' WITH USERNAME: 
            var user = await userManager.FindByNameAsync(loginDto.UserName);
            if (user is null)
            {
                return null;   //WE RETURN NULL TO CONTROLLER
            }

            // CHECK PASSWORD FOR THE USER: 
            var isPasswordCorrect = await userManager.CheckPasswordAsync(user, loginDto.Password);

            if (!isPasswordCorrect)
            {
                return null;
            }

            //IF BOTH 'USER' AND 'PASSWORD' ARE VALID, [WE RETURN TOKEN AND USER-INFO TO OUR FRONTEND]:

            //var newToken = 'flasdjflsdsdf' ;
            //var userInfo = ; //WE NEED TO SEND IT TO THE 'FRONTEND', HERE USER-INFO, EQUAL TO AN OBJECT OB RESULT, BUT LET'S CREATE THE TWO HELPER FUNCITON FOR THEM, BECAUSE WE WANT TO USE THEM ON ANOHTER FUNCTION, SO LETS CREATE TEHM: FIRST ONE IS : GENERATEJWTTOKENASYNC, AND ANOTHER ONE IS 'GENERATEUSERINFOOBJECTS':

            var newToken = await GenerateJWTTokenAsync(user); //WE PASS 'USER(USERNAME)' TO TOKEN AND ALL OTHER RELATED DATA: 
            var roles = await userManager.GetRolesAsync(user);
            var userInfo = GenerateUserInfoObject(user, roles);//CREATING AN OBJECT USING 'USER' AND 'ROLE' //HERE I NEED TO CREATE ANOTHER HELPER FUNCTION, TO USE IT ON ANOHTER FUNCTION. 

            await logService.SaveNewLog(user.UserName, "New Login...");  //AFTER CREATING USER-INFO RESULT , ALSO I WANT TO HAVE A NEW LOG. 

            //ONCE LOGIN, WE PASS THE DATA TO CONTROLLER:
            return new LoginServiceResponseDto()
            {
                NewToken = newToken,
                UserInfo = userInfo,
            };
        }


        public async Task<GeneralServiceResponseDto> UpdateRoleAsync(ClaimsPrincipal User, UpdateRoleDto updateRoleDto)
        {
            //FIRST GET THE USER: 
            var user = await userManager.FindByNameAsync(updateRoleDto.UserName);
            if (user is null)
            {
                return new GeneralServiceResponseDto()
                {
                    IsSucceed = false,
                    StatusCode = 404, //NOT FOUND
                    Message = "Invalid UserName...",
                };
            }

            //THEN FIND THE ROLES OF THE USER: 
            var userRoles = await userManager.GetRolesAsync(user);

            //JUST THE 'OWNER' AND 'ADMIN' CAN CHANGE/UPDATE THE ROLE: 
            if (User.IsInRole(StaticUserRoles.ADMIN))
            {
                //IF THE USER IS 'ADMIN':
                if (updateRoleDto.NewRole == RoleType.USER || updateRoleDto.NewRole == RoleType.MANAGER)
                {
                    //NOW, ADMIN CAN CHANGE THE ROLE OF EVERYONE, [EXCEPT THE OWNER AND THE ADMINS]. 
                    //HOW, WE CAN GET, THE USER THAT WE ARE GOING TO UPDATE IS NOT ADMIN OR OWNER , IT EASY, WE CAN SIMPLIY CHECK ,[BECAUSE WE HAVE 'USER' HERE' AND WE HAVE USERROLES HERE']
                    if (userRoles.Any(q => q.Equals(StaticUserRoles.OWNER) || q.Equals(StaticUserRoles.ADMIN)))
                    {
                        //IF THE USER IS 'ADMIN' AND 'OWNER' WE CAN'T ABLE TO CHANGE ITS ROLE:
                        return new GeneralServiceResponseDto()
                        {
                            IsSucceed = false,
                            StatusCode = 403, //FORBIDDEN
                            Message = "You Are Not Allowed To Change The User...",
                        };
                    }

                    //ELSE IF WE CHANGE IT TO : "USER' OR "MANAGER":
                    else
                    {
                        await userManager.RemoveFromRolesAsync(user, userRoles);  //FIRST WE REMOVE IT, BY PASSING THE USER AND ITS ROLE.
                        await userManager.AddToRoleAsync(user, updateRoleDto.NewRole.ToString());  //FIRST REMOVE, THEN ONLY ADD A NEW ROLE, WITH A 'USER' AND 'UPDATE TO AND NEWROLE'  [NOTE: AddToRolesAsync() expects IEnumerable<string>, not a single string, WHEREAS FOR Add a single role, USE AddToRoleAsync() (singular):]
                        await logService.SaveNewLog(user.UserName, "User Roles Updated...");  //THEN SAVE THE CHANGES ON LOG...
                        return new GeneralServiceResponseDto()
                        {
                            IsSucceed = true,
                            StatusCode = 200,
                            Message = "Role Updated Successfully...",
                        };
                    };
                }

                //IF THE UPDATED ROLE IS 'NOT A USER OR A MANAGER': 
                else return new GeneralServiceResponseDto()
                {
                    IsSucceed = false,
                    StatusCode = 403, //FORBIDDEN
                    Message = "You Are Not Allowed To Change The Role Of User...",
                };
            }
            //ELSE, WE KNOW, IF THE ROLE IS NOT IN ADMIN, IT IS FOR 'OWNER'
            else
            {
            //USER IS OWNER: 
                if (userRoles.Any(q => q.Equals(StaticUserRoles.OWNER)))
                {
                    return new GeneralServiceResponseDto()
                    {
                        StatusCode = 403,
                        IsSucceed = false,
                        Message = "You Are Not Allowed To Change The User...",
                    };
                }
                else
                {
                    await userManager.RemoveFromRolesAsync(user, userRoles);
                    await userManager.AddToRoleAsync(user, updateRoleDto.NewRole.ToString()); // [NOTE: AddToRoleAsync() accepts a single role (string), whereas AddToRolesAsync() accepts multiple roles (IEnumerable<string>). ]
                    await logService.SaveNewLog(user.UserName, "User Roles Updated...");
                    return new GeneralServiceResponseDto()
                    {
                        IsSucceed = true,
                        StatusCode = 200,
                        Message = "Roles Updated Successfully..."
                    };
                }
                ;
            }
        }


        public async Task<LoginServiceResponseDto?> MeAsync(MeDto meDto)
        {
            var jwtSecret = configuration["JWT_SECRET_KEY"]
    ?? throw new InvalidOperationException("JWT secret missing");

            //FOR 'MEASYNC' WE RECEIVE 'MeDto' THAT CONTAINS 'JWT TOKENS' WHICH WE NEED TO DECODE IT, AND RECEIVE THE DATA OF IT AND WORK ON IT...
            //SO, FIRST WE NEED TO CREATE A HANDLER TO HANLDE OUR TOKENS: 
            ClaimsPrincipal handler = new JwtSecurityTokenHandler().ValidateToken(meDto.Token, new TokenValidationParameters() //WHILE CREATING A TOKEN, THERE WE USE WRITING, HERE WE ARE [VALIDATING] THE TOKEN: 
            {
                //WE COPY ALL THE VALIDATION KEY LIKE: VALIDATEISSUER, VALIDATEAUDIENCE, SIGNIN KEY...
                //HERE WE NEED TO PERFORM SOME VALIDATION:  
                ValidateIssuer = true,
                ValidateAudience = true,
                ValidIssuer = configuration["JWT_ISSUER"],
                ValidAudience = configuration["JWT_AUDIENCE"],
                IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSecret))
            }, out SecurityToken securityToken); //TAKE THE OUTPUT AS SECURITY TOKENS. 


            string decodedUserName = handler.Claims.First(q => q.Type == ClaimTypes.Name).Value; // WE ARE CREATING THE HANDLER, AND THE HANDLER CONTAINS THE 'USER CLAIM', INSIDE THAT WE SERACH FOR ITS NAME AND ITS VALUE OF IT. 
            if (decodedUserName is null)
            {
                return null;
            }

            var user = await userManager.FindByNameAsync(decodedUserName);
            if (user is null)
            {
                return null;
            }

            //AFTER THAT, WE NEED TO CREATE OUR 'TOKEN' , WE ARE SURE THAT, OUR USE IS EXIST ON DATABASE, SO LETS CREATE TOKEN: 

            var newToken = await GenerateJWTTokenAsync(user);
            var roles = await userManager.GetRolesAsync(user);
            var userInfo = GenerateUserInfoObject(user, roles);

            await logService.SaveNewLog(user.UserName, "New Token Generated");  //HERE WE GET TOKEN GENERATED,BECAUSE HERE WE ARE NOT LOGIN


            return new LoginServiceResponseDto()
            {
                NewToken = newToken,
                UserInfo = userInfo,
            };
        }

        public async Task<IEnumerable<UserInfoResult>> GetUsersListAsync()
        {
            var users = await userManager.Users.ToListAsync();
            List<UserInfoResult> userInfoResult = new List<UserInfoResult>();

            foreach (var user in users)
            {
                //HERE WE FIRST GET THE ROLES, WITH HELP OF THAT FIND THE USER INFO, USING [HELPER FUNCITON], THEN PASS IT TO THE LIST.
                var roles = await userManager.GetRolesAsync(user);
                var userInfo = GenerateUserInfoObject(user, roles);
                userInfoResult.Add(userInfo);
            }
            return userInfoResult;
        }


        public async Task<UserInfoResult?> GetUserDetailsByUserNameAsync(string userName)
        {
            var user = await userManager.FindByNameAsync(userName);
            if (user is null)
            {
                return null;
            }

            var roles = await userManager.GetRolesAsync(user);
            var userInfo = GenerateUserInfoObject(user, roles);
            return userInfo; //HERE WE GET THE SPECIFIC USER-INFO BY THE GIVEN NAME, BY THE CONTROLLER. 
        }

        public async Task<IEnumerable<string>> GetUsernamesListAsync()
        {
            var userName = await userManager.Users.Select(q => q.UserName).ToListAsync();
            return userName;
        }










        //GenerateJWTTokenAsync:
        //When generating a JWT(JSON Web Token) in ASP.NET Core, you need to define Claims, Signing Credentials, Expiration Time, Issuer, Audience, and Secret Key.

        private async Task<string> GenerateJWTTokenAsync(ApplicationUser user)
        {
            //FIRST THING, WE NEED TO HAVE THE ROLES: 
            var userRoles = await userManager.GetRolesAsync(user); //THIS IS ALL [ROLE], THAT THIS USER CAN HAVE, IT MAY BE OWNER,ADMIN ETC.

            //THEN CREATING , AN AUTHCLAIMS OF NEW LIST OF [CLAIMS], THESE ARE THE CLAIMS WHICH WE WANT IT IN OUR TOKENS: 
            var authClaims = new List<Claim>
            {
                new Claim(ClaimTypes.Name , user.UserName),
                new Claim(ClaimTypes.NameIdentifier, user.Id),
                new Claim("FirstName", user.FirstName) ,  //WE CAN ALSO PASS, [A CUSTOM CLAIM] AS THE TOKEN:  
                new Claim("LastName", user.LastName),      //THESE WILL BE [RETURN IN JWT.IO]
            };

            //WE NEED TO [ADD EACH OF OUR ROLE TO CLAIM]:
            foreach (var userrole in userRoles)
            {
                authClaims.Add(new Claim(ClaimTypes.Role, userrole));   
            }

            //ONCE ADDED ROLE TO AUTHCLAIMS, NOW WORK ON [SECRET KEY AND CREDENTIALS] IN A TOKEN OBJECT :
            //var authSecret = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(configuration["JWT:Secret"]));  //IT WOULD BE NEW SYMMETRIC SECURITY KEY,THIS SECRET IS COMING FROM [APPSETTING.JSON = JWT:SECRET].

            //var authSecret = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(configuration["JWT_SECRET_KEY"]));  //REPLACE THIS WITH BELOW LINE;
            var authSecret = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(
                    Environment.GetEnvironmentVariable("JWT_SECRET_KEY")
                    ?? throw new Exception("JWT_SECRET_KEY missing")
                )
            );         
            
            //NOW LETS CREATE CREDENTIALS:
            var signingCredential = new SigningCredentials(authSecret, SecurityAlgorithms.HmacSha256);  //USING THIS ALGO, WE CAN CHECK JWT.IO

            //NOW WE HAVE NEW TOKENS: 
            var tokenObject = new JwtSecurityToken(
                //issuer: configuration["JWT:ValidIssuer"],
                //issuer: configuration["JWT_ISSUER"],
                issuer: Environment.GetEnvironmentVariable("JWT_ISSUER")
    ?? throw new Exception("JWT_ISSUER missing"),
                //audience: configuration["JWT:ValidAudience"],
                //audience: configuration["JWT_AUDIENCE"],
                audience: Environment.GetEnvironmentVariable("JWT_AUDIENCE")
    ?? throw new Exception("JWT_AUDIENCE missing"),  //NOW REMEMBER THIS: This makes your issuer, audience and secret key use the same environment-variable approach.


                  //notBefore: DateTime.Now, //NOT BEFORE, IS THE STAMP OF SECURITY TIME STAMP OF CREATION.
                  //expires: DateTime.Now.AddHours(3),  //WHEN TOKEN EXPIRES

                  notBefore: DateTime.UtcNow,
    expires: DateTime.UtcNow.AddHours(3),

                claims: authClaims,
                signingCredentials: signingCredential
                );

            //AFTER THAT WE GIVE A TOKEN OF STRING OF TOKEN:
            string token = new JwtSecurityTokenHandler().WriteToken(tokenObject);
            return token;
        }

        //GenerateUserInfoObject:
        //[REMEMBER:This is a good approach because you're reusing your GenerateUserInfoObject() helper method instead of repeating the DTO mapping.]

        private UserInfoResult GenerateUserInfoObject(ApplicationUser user, IEnumerable<string> Roles)
        {
            //INSTEAD OF THIS, WE CAN USE [AUTOMAPPER] PACKAGE, BUT WE DON'T WANT IN THIS PROJECT. 
            return new UserInfoResult()
            {
                Id = user.Id,
                FirstName = user.FirstName,
                LastName = user.LastName,
                UserName = user.UserName,
                Email = user.Email,
                CreatedAt = user.CreatedAt,
               // Roles = user.Roles,         //roles field is returning null because ASP.NET Core Identity does not automatically populate user roles when you retrieve users using UserManager.
                Roles = Roles.ToList(),        // [ IMPORTANT: This is called parameter passing in C#. ]
            };
        }
    }
}