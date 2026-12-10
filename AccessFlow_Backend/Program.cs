
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Abstractions;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using System.Text;
using System.Text.Json.Serialization;
using UserManagementSystem.Core.DbContext;
using UserManagementSystem.Core.Entities;
using UserManagementSystem.Core.Interfaces;
using UserManagementSystem.Core.Services;

//------------------------------------------------------------------------------------------
//STEP 100: MAKE THE JWT SECRET KEY, DATABASE CONNCETION , AUDIENCE AND ISSUER TO MAKE IT AS SECURED, HERE FIRST WE NEED TO CREATEA NEW FILE ".ENV" AND STORE THE VARIABLES WITH THE VALUES. THEN WE CLEAN THE PROPERTIS FORM APPSETTING. JSON, AND DIRECTLY ACCESSING IT FORM PROGRAM.CS FILE, BY INSTALLING THE PACKAGE OR USING TERMINAL: " dotnet add package DotNetEnv"
//ONCE INSTALLED,  RUN BEFORE THE BUILDER, AND THEN DO CONFIGURATION FOR ALL , DEFINE THE VARIABLE THAT CALLS THE ENV VARIABLE, UWING THE ENV DEFINED VARIABLE, WHICH WE DEFIND. 
//AFTER DEFINING IT, MAKE CHANGES ON THE SERVICES WHERE-EVER IT IS USED. CHANGE IT TO EVERYWHEREAND CALL IT DIRECTLY USING THE VARIABLE NAME , [NOT THE ENV. DECLARED VARIBALE.]
// SIMILARY, HERE IN THIS PROGRAM. CS> WE DO FOR THE SERVICES LIKE DBCONTEXT AND AUTHENTICATION BASED, 
//ALONG WITHT THAT ,WE  NEED TO ALSO MAKE CHANGES ON AUTHSERVICE, AS THAT ALSO USES THIS ... 

//ONCE DONE, CREATE A GITIGNORE FILE AND PASS THE ENV FOLDER, TO IT , SO THAT IT WILL NOT GOING TO BE TRACTED OR STORED BY GITHUB, 

var builder = WebApplication.CreateBuilder(args);

var envPath = Path.GetFullPath(
    Path.Combine(AppContext.BaseDirectory, "../../../.env")
);

Console.WriteLine($"ENV Path: {envPath}");
Console.WriteLine($"ENV Exists: {File.Exists(envPath)}");

DotNetEnv.Env.Load(envPath);

//Then configure your application:
var connectionString =
    Environment.GetEnvironmentVariable("DB_CONNECTION")
    ?? throw new Exception("DB connection missing");

var jwtIssuer =
    Environment.GetEnvironmentVariable("JWT_ISSUER")
    ?? throw new Exception("JWT issuer missing");

var jwtAudience =
    Environment.GetEnvironmentVariable("JWT_AUDIENCE")
    ?? throw new Exception("JWT audience missing");

var jwtSecret =
    Environment.GetEnvironmentVariable("JWT_SECRET_KEY")
    ?? throw new Exception("JWT secret missing");


//----------------------------------------------------------------------------

// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();



//STEP 8: CONFIGURATION AND REGISTER THE APPLICATION DBCONTEXT IN PROGRAM.CS FILE + ESTABLISH THE CONNECTION IN APPSETTING.JSON + THEN CREATE MIGRATION [add-migration init, update database]
//builder.Services.AddDbContext<ApplicationDbContext>(option => option.UseSqlServer(builder.Configuration.GetConnectionString("dbcs")));
builder.Services.AddDbContext<ApplicationDbContext>(option => option.UseSqlServer(connectionString)); //HERE WE PASS THE VARIABLE AFTER THE CONFIGURAITON, TO MAKE IT AS SECURE..


//STEP 9: NOW, PERFORMING CONFIGURATION FOR ENUMS IN PROGRAM.CS FILE,[AS WE NEED TO USE ENUMERATION, FOR DEFINING ROLES IN THE APP]: [Then Dto's]
builder.Services.AddControllers().AddJsonOptions(options =>
{
    options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
});


//STEP 21: ONCE CREATED ENTITIES,DTOS,CONSTANTS, NOW WE NEED TO "ADD IDENTITY TO THE SERVICES "IDENTITY FRAMEWORK HERE SO WE NEED THESE THINGS: 
builder.Services
    .AddIdentity<ApplicationUser, IdentityRole>()    //HERE , WE MUST HAVE TO DEFINE THE IDENTITY TYPES, WHICH IS 'IDENTITY USER AND IDENTITY ROLE' WHICH WE MUST GIVE AS A DEFAULT.
    .AddEntityFrameworkStores<ApplicationDbContext>() //HERE USING IDENTITY, WE MUST HAVE TO ALSO STORE THE ENTITY FRAMEWORK WITH THE APPDBCONTEXT.
    .AddDefaultTokenProviders();  //AND AFTER THAT, WE MUST HAVE TO ALSO PROVIDE: SOME DEFAULT TOKEN PROVIDERS, WHICH IS DEFAULT WITH THE IDENTITY PACKAGE 

//STEP 22: NOW ONCE ADDED THE IDENTITY,NOW WE NEED TO CONFIGURE THE IDENTITY: 
builder.Services.Configure<IdentityOptions>(options =>
{
    //HERE WE CAN DO, A LOTS OF OPTIONS: STORE, SIGNIN, LOGIN, LOGOUT , PASSWORD ETC. 
    options.Password.RequiredLength = 8;
    options.Password.RequireDigit = false;
    options.Password.RequireLowercase = false;
    options.Password.RequireUppercase = false;
    options.Password.RequireNonAlphanumeric = false;
    options.SignIn.RequireConfirmedAccount = false;
    options.SignIn.RequireConfirmedEmail = false;
    options.SignIn.RequireConfirmedPhoneNumber = false;
});


// STEP 23: NOW ADDING , THE AUTHENTICATION SCHEMA AND JWT BEARER CONFIGURATION: + [DEFINING THE KEY-VALUES FOR AUTHENTICATION IN APPSETTING.JSON] FOR JWT + ALSO, WE MUST HAVE TO ADD -> app.UseAuthentication() Middleware BEFORE, app.useAutherization():
builder.Services
    .AddAuthentication(options =>
    {
        options.DefaultScheme = JwtBearerDefaults.AuthenticationScheme;
        options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
        options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;   //THESE ARE THE AUTHENTICATION SCHEMAS WE NEED TO ADD.
    })
    .AddJwtBearer(options =>
    {
        options.SaveToken = true;
        options.RequireHttpsMetadata = false;

        options.TokenValidationParameters = new Microsoft.IdentityModel.Tokens.TokenValidationParameters()  //HERE WE WRITE, "NEW TOKENVALIDATI....."
        {
            //HERE WE DEFINE THE VALIDATION: 
            ValidateIssuer = true,
            ValidateAudience = true,
            //ValidIssuer = builder.Configuration["JWT:ValidIssuer"],
            ValidIssuer = jwtIssuer,
            //ValidAudience = builder.Configuration["JWT:ValidAudience"],
            ValidAudience = jwtAudience,
            //IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(builder.Configuration["JWT:Secret"]))
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSecret))
        };

    });

//REMEMEBER: WE MUST HAVE TO Register Swagger services, AFTER ADDING SERVICES.
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>       //STEP 40: HERE WE NEED TO : SEND REQUEST HEADER TO SWAGGER USING THIS SERVICES.
{
    options.AddSecurityDefinition("Bearer", new Microsoft.OpenApi.Models.OpenApiSecurityScheme
    {
        Name = "Authorization",
        In = Microsoft.OpenApi.Models.ParameterLocation.Header,
        Description = "Please Enter your Token with this format:'Bearer Your_Token' ",
        Type=Microsoft.OpenApi.Models.SecuritySchemeType.ApiKey,
        BearerFormat = "JWT",
        Scheme = "bearer",
    });

    options.AddSecurityRequirement(new Microsoft.OpenApi.Models.OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Name = "Bearer",
                In = ParameterLocation.Header,
                Reference = new OpenApiReference
                {
                    Id = "Bearer",
                    Type = ReferenceType.SecurityScheme
                }
            },
            new List<string>()
        }
    });
});  


//STEP 29: INJECT 'LOG SERVICE', 'MESSAGE SERVICE', , 'AUTHSERVICE' IN PROGRAM.CS: 
builder.Services.AddScoped<IMessageService, MessageService>();
builder.Services.AddScoped<ILogService, LogService>();
builder.Services.AddScoped<IAuthService, AuthService>();


var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    //app.MapOpenApi();
    //REMEMBER: HERE I MUST ADD THE METHODS, BY WHICH WE CAN RUN THE APPLICATION ON LOCAL HOST AND TEST THE API , WITH SWAGGER: 
    app.UseSwagger();
    app.UseSwaggerUI();

}


//STEP 41: AFTER, BUILD, AND HTTP CONFIGURATION, WE CAN DESIGN: [HANDLE CORS POLICY ERROR]:
app.UseCors(options =>
{
    options.AllowAnyHeader();
    options.AllowAnyMethod();
    options.AllowAnyOrigin();   //THESE WILL HELP US, TO AVOID 'CORS POLICY' ,[ AND NOW TEST THE BACKEND WITH SWAGGER AGAIN AND START BUILDING FRONTEND UI]
});

app.UseHttpsRedirection();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();
