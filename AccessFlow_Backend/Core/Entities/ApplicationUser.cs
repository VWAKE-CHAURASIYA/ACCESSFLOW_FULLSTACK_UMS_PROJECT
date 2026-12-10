using Microsoft.AspNetCore.Identity;
using System.ComponentModel.DataAnnotations.Schema;

namespace UserManagementSystem.Core.Entities
{
    //STEP 1: FIRST I NEED TO INSTALL THE 'NUGET PACKAGE' FOR OUR PROJECTS LIKE: EF CORE -TOOLS, DESIGN, SQLSERVER, EFCORE IDENTITY, JWT BEARER FOR AUTHENTICATION AND AUTHERIZATION.
    // STEP 2: CREATE THE PROJECT FOLDERS, LIKE: CONSTANTS, DBCONTEXT, DTO'S, ENTITIES, INTERFACES AND SERVICES.
    //STEP 3: INSIDE THE ENTITIES, HERE WE NEED TO DEFINE THE APPLICATION CLASS, [AS WE USE HERE IDENTITY FRAMEWORK, TO GET THE RESOURCES], WE NEED TO INHERIT IT FROM THE IDENTITY FRAMEWORK, TO USE THE TABLE INSIDE THE IDENTITY FRAMEWORK COMES WITH DEFAULT. 
    public class ApplicationUser: IdentityUser
    {
        //IDENTITYUSER CLASS, CONTAINS A LOTS OF PROPERTIES LIKE: EMAIL, USERNAME, AND PASSWORD , WHICH I HAVE TO USE IT HERE.
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Address { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.Now;

        [NotMapped]  //BECAUSE, WE DONT WANT TO MAP THE LIST, AND TO AVOID 'CIRCULAR DEPENDENCY'
        public IList<string> Roles { get; set; }
    }
}
