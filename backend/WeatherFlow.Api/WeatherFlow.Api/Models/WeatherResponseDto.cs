namespace WeatherFlow.Api.Models;

public class WeatherResponseDto
{
    public string City { get; set; } = string.Empty;
    public string Country { get; set; } = string.Empty;
    public string Condition { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public double Temp { get; set; }
    public double FeelsLike { get; set; }
    public int Humidity { get; set; }
    public double WindSpeed { get; set; }
    public double Pressure { get; set; }

    public List<HourlyForecastDto> Hourly { get; set; } = new();
    public List<DailyForecastDto> Daily { get; set; } = new();
}

public class HourlyForecastDto
{
    public string Time { get; set; } = string.Empty;
    public double Temp { get; set; }
    public string Condition { get; set; } = string.Empty;
}

public class DailyForecastDto
{
    public string Day { get; set; } = string.Empty;
    public double High { get; set; }
    public double Low { get; set; }
    public string Condition { get; set; } = string.Empty;
}