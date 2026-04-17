using System.Net.Http.Json;
using Hmcts.Api.Data;
using Hmcts.Api.Models;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.EntityFrameworkCore;

namespace Hmcts.Tests;

public class TasksApiIntegrationTests : IClassFixture<WebApplicationFactory<Program>>, IAsyncLifetime
{
    private readonly WebApplicationFactory<Program> _factory;
    private readonly HttpClient _client;

    public TasksApiIntegrationTests(WebApplicationFactory<Program> factory)
    {
        _factory = factory;
        _client = factory.CreateClient();
    }

    public Task InitializeAsync()
    {
        return Task.CompletedTask;
    }

    public async Task DisposeAsync()
    {
        // Clean up database after each test run
        using var scope = _factory.Services.CreateScope();
        var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
        context.Tasks.RemoveRange(context.Tasks);
        await context.SaveChangesAsync();
    }

    [Fact]
    public async Task Can_Create_Get_Update_Delete_Task()
    {
        // 1. Create a task
        var createRequest = new CreateTaskDto { Title = "Integration test task", Description = "Some description" };
        var createResponse = await _client.PostAsJsonAsync("/api/tasks", createRequest);
        createResponse.EnsureSuccessStatusCode();

        var createdTask = await createResponse.Content.ReadFromJsonAsync<TaskItem>();
        Assert.NotNull(createdTask);
        Assert.Equal("Integration test task", createdTask.Title);
        Assert.Equal(Hmcts.Api.Models.TaskStatus.ToDo, createdTask.Status);

        // 2. Get the task
        var getTasksResponse = await _client.GetAsync("/api/tasks");
        getTasksResponse.EnsureSuccessStatusCode();

        var tasks = await getTasksResponse.Content.ReadFromJsonAsync<IEnumerable<TaskItem>>();
        Assert.NotNull(tasks);
        Assert.Contains(tasks, t => t.Id == createdTask.Id);

        // 3. Update the task
        var updateRequest = new UpdateTaskStatusDto { Status = "InProgress" };
        var updateResponse = await _client.PutAsJsonAsync($"/api/tasks/{createdTask.Id}/status", updateRequest);
        updateResponse.EnsureSuccessStatusCode();

        // 4. Verify update
        var getTasksResponse2 = await _client.GetAsync("/api/tasks");
        var tasks2 = await getTasksResponse2.Content.ReadFromJsonAsync<IEnumerable<TaskItem>>();
        var updatedTask = tasks2?.FirstOrDefault(t => t.Id == createdTask.Id);
        Assert.NotNull(updatedTask);
        Assert.Equal(Hmcts.Api.Models.TaskStatus.InProgress, updatedTask.Status);

        // 5. Delete the task
        var deleteResponse = await _client.DeleteAsync($"/api/tasks/{createdTask.Id}");
        deleteResponse.EnsureSuccessStatusCode();

        // 6. Verify delete
        var getTasksResponse3 = await _client.GetAsync("/api/tasks");
        var tasks3 = await getTasksResponse3.Content.ReadFromJsonAsync<IEnumerable<TaskItem>>();
        Assert.DoesNotContain(tasks3 ?? Array.Empty<TaskItem>(), t => t.Id == createdTask.Id);
    }
}
