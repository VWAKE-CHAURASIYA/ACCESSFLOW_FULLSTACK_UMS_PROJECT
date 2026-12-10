using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using UserManagementSystem.Core.Entities;

namespace UserManagementSystem.Core.DbContext
{
    //STEP 7: ONCE CREATED OUR ALL ENTITIES, NOW I NEED TO DEFINE APPL'n DB CONTEXT CLASS, WHICH IS USED TO CONNECT , OUR MODEL ENTITIES WITH THE DATABASE: 
    //AS I USE, IDENTITY HERE, SO HERE WITH APPDBCONTEXT, WE INHERIT, IDENTITYDBCONTEXT INSTEAD OF DBCONTEXT CLASS .
    public class ApplicationDbContext : IdentityDbContext<ApplicationUser>
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
        {
        }

        //NOW HERE I NEED TO DEFINE THE DBSET FOR THE BUSINESS ENTITIES. [THE TABLES THAT ARE PRESENT IN THE DATABSE]
        //CURRENTLY WE HAVE, APPLICATION USER, LOG AND MESSAGE: 
        public DbSet<Log> Logs { get; set; }

        public DbSet<Message> Messages { get; set; }

        //HERE I WANT TO 'OVERRIDE THE NAME OF MY IDENTITY TABLE, AS IDENTITY CONTEXT HAS SOME DEFAULT NAMES, SO FOR CHANGING, WE TYPE, 'OVERRIDE ONMODEL':
        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            //CONFIG ANYTHING WHICH WE WANT: 
            builder.Entity<ApplicationUser>(e =>
            {
                e.ToTable("Users");
            });

            //IUC+IUL+IUT+IUR
            builder.Entity<IdentityUserClaim<string>>(e =>
            {
                e.ToTable("UserClaims");
            });

            builder.Entity<IdentityUserLogin<string>>(e =>
            {
                e.ToTable("UserLogins");
            });

            builder.Entity<IdentityUserToken<string>>(e =>
            {
                e.ToTable("UserTokens");
            });


            builder.Entity<IdentityUserRole<string>>(e =>
            {
                e.ToTable("UserRoles");
            });


            //IR + IRC
            builder.Entity<IdentityRole>(e =>
            {
                e.ToTable("Roles");
            });


            builder.Entity<IdentityRoleClaim<string>>(e =>
            {
                e.ToTable("RoleClaims");
            });




        }
       
    }
}
