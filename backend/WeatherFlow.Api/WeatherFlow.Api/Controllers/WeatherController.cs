using Microsoft.AspNetCore.Mvc;
using WeatherFlow.Api.Services;

namespace WeatherFlow.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class WeatherController : ControllerBase
{
    private readonly WeatherService _weatherService;

    public WeatherController(WeatherService weatherService)
    {
        _weatherService = weatherService;
    }

    [HttpGet]
    public async Task<IActionResult> GetWeather([FromQuery] string city)
    {
        var result = await _weatherService.GetWeatherByCityAsync(city);

        if (result == null)
            return NotFound(new { message = "City weather data could not be found." });

        return Ok(result);
    }
}