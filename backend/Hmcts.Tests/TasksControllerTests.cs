using Moq;
using Microsoft.EntityFrameworkCore;
using Hmcts.Api.Controllers;
using Hmcts.Api.Data;
using Hmcts.Api.Models;
using Microsoft.AspNetCore.Mvc;

namespace Hmcts.Tests
{
    public class TasksControllerTests
    {
        private ApplicationDbContext GetInMemoryContext()
        {
            var options = new DbContextOptionsBuilder<ApplicationDbContext>()
                .UseSqlite("DataSource=:memory:")
                .Options;
            
            var context = new ApplicationDbContext(options);
            context.Database.OpenConnection();
            context.Database.EnsureCreated();
            
            return context;
        }

        [Fact]
        public async Task GetTasks_ReturnsAllTasks()
        {
            // Arrange
            using var context = GetInMemoryContext();
            context.Tasks.Add(new TaskItem { Title = "Task 1" });
            context.Tasks.Add(new TaskItem { Title = "Task 2" });
            await context.SaveChangesAsync();

            var controller = new TasksController(context);

            // Act
            var result = await controller.GetTasks();

            // Assert
            var actionResult = Assert.IsType<ActionResult<IEnumerable<TaskItem>>>(result);
            Assert.Equal(2, actionResult.Value?.Count() ?? 0);
        }

        [Fact]
        public async Task CreateTask_AddsTaskAndReturnsCreated()
        {
            // Arrange
            using var context = GetInMemoryContext();
            var controller = new TasksController(context);
            var dto = new CreateTaskDto { Title = "Test Task", Description = "Test Details" };

            // Act
            var result = await controller.CreateTask(dto);

            // Assert
            var actionResult = Assert.IsType<ActionResult<TaskItem>>(result);
            var createdAtResult = Assert.IsType<CreatedAtActionResult>(actionResult.Result);
            var returnedTask = Assert.IsType<TaskItem>(createdAtResult.Value);
            Assert.Equal("Test Task", returnedTask.Title);
            Assert.Equal(Hmcts.Api.Models.TaskStatus.ToDo, returnedTask.Status);
        }

        [Fact]
        public async Task UpdateTaskStatus_ValidStatus_UpdatesSuccessfully()
        {
            // Arrange
            using var context = GetInMemoryContext();
            var task = new TaskItem { Title = "Task 1", Status = Hmcts.Api.Models.TaskStatus.ToDo };
            context.Tasks.Add(task);
            await context.SaveChangesAsync();

            var controller = new TasksController(context);
            var dto = new UpdateTaskStatusDto { Status = "InProgress" };

            // Act
            var result = await controller.UpdateTaskStatus(task.Id, dto);

            // Assert
            Assert.IsType<NoContentResult>(result);
            var updatedTask = await context.Tasks.FindAsync(task.Id);
            Assert.Equal(Hmcts.Api.Models.TaskStatus.InProgress, updatedTask!.Status);
        }

        [Fact]
        public async Task DeleteTask_ExistingId_RemovesTask()
        {
            // Arrange
            using var context = GetInMemoryContext();
            var task = new TaskItem { Title = "Task 1" };
            context.Tasks.Add(task);
            await context.SaveChangesAsync();

            var controller = new TasksController(context);

            // Act
            var result = await controller.DeleteTask(task.Id);

            // Assert
            Assert.IsType<NoContentResult>(result);
            Assert.Empty(context.Tasks);
        }
    }
}
