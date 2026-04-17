FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

# Copy csproj and restore as distinct layers
COPY ["Hmcts.Api/Hmcts.Api.csproj", "Hmcts.Api/"]
RUN dotnet restore "Hmcts.Api/Hmcts.Api.csproj"

# Copy everything else and build
COPY Hmcts.Api/ Hmcts.Api/
WORKDIR "/src/Hmcts.Api"
RUN dotnet build "Hmcts.Api.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "Hmcts.Api.csproj" -c Release -o /app/publish /p:UseAppHost=false

# Final stage/image
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app
COPY --from=publish /app/publish .

# Expose port 5013
EXPOSE 5013
ENV ASPNETCORE_URLS=http://+:5013

ENTRYPOINT ["dotnet", "Hmcts.Api.dll"]
