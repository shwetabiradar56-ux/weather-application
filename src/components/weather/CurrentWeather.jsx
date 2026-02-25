import React, { useEffect } from 'react';
import { 
  Droplets, 
  Wind, 
  Eye, 
  Gauge, 
  Sunrise, 
  Sunset,
  Thermometer,
  Heart,
  RefreshCw,
  MapPin
} from 'lucide-react';
import { useWeatherContext } from '../../context/WeatherContext';
import { useWeather } from '../../hooks/useWeather';
import GlassCard from '../common/GlassCard';
import { 
  formatTemperature, 
  formatWindSpeed, 
  formatPressure, 
  formatHumidity,
  formatVisibility,
  formatTime,
  getWeatherIcon,
  formatUVIndex
} from '../../utils/formatters';
import * as LucideIcons from 'lucide-react';

const CurrentWeather = () => {
  const { 
    currentWeather, 
    currentLocation, 
    units, 
    saveLocation, 
    removeSavedLocation, 
    savedLocations 
  } = useWeatherContext();
  const { fetchCurrentWeather, refreshWeather } = useWeather();

  useEffect(() => {
    if (!currentWeather) {
      fetchCurrentWeather();
    }
  }, [currentWeather, fetchCurrentWeather]);

  if (!currentWeather) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-slate-400">Loading weather data...</p>
      </div>
    );
  }

  const { current, location } = currentWeather;
  const isSaved = savedLocations.includes(currentLocation);

  // Country name mapper to ensure English names
  const countryNameMap = {
    '印度': 'India',
    '中国': 'China',
    '美国': 'United States',
    '英国': 'United Kingdom',
    '法国': 'France',
    '德国': 'Germany',
    '日本': 'Japan',
    '韩国': 'South Korea',
    '俄罗斯': 'Russia',
    '巴西': 'Brazil',
    '澳大利亚': 'Australia',
    '加拿大': 'Canada',
    '意大利': 'Italy',
    '西班牙': 'Spain',
    '墨西哥': 'Mexico',
    '印度尼西亚': 'Indonesia',
    '土耳其': 'Turkey',
    '沙特阿拉伯': 'Saudi Arabia',
    '南非': 'South Africa',
    '阿根廷': 'Argentina',
    '泰国': 'Thailand',
    '埃及': 'Egypt',
    '巴基斯坦': 'Pakistan',
    '尼日利亚': 'Nigeria',
    '孟加拉国': 'Bangladesh',
    '菲律宾': 'Philippines',
    '越南': 'Vietnam',
    '埃塞俄比亚': 'Ethiopia',
    '伊朗': 'Iran',
    '刚果': 'Congo',
    '缅甸': 'Myanmar',
    '坦桑尼亚': 'Tanzania',
    '肯尼亚': 'Kenya',
    '乌干达': 'Uganda',
    '阿尔及利亚': 'Algeria',
    '苏丹': 'Sudan',
    '摩洛哥': 'Morocco',
    '阿富汗': 'Afghanistan',
    '波兰': 'Poland',
    '乌克兰': 'Ukraine',
    '伊拉克': 'Iraq',
    '马来西亚': 'Malaysia',
    '乌兹别克斯坦': 'Uzbekistan',
    '秘鲁': 'Peru',
    '安哥拉': 'Angola',
    '加纳': 'Ghana',
    '也门': 'Yemen',
    '莫桑比克': 'Mozambique',
    '尼泊尔': 'Nepal',
    '委内瑞拉': 'Venezuela',
    '马达加斯加': 'Madagascar',
    '喀麦隆': 'Cameroon',
    '科特迪瓦': 'Ivory Coast',
    '朝鲜': 'North Korea',
    '澳大利亚': 'Australia',
    '中国台湾': 'Taiwan',
    '尼日尔': 'Niger',
    '斯里兰卡': 'Sri Lanka',
    '布基纳法索': 'Burkina Faso',
    '马里': 'Mali',
    '罗马尼亚': 'Romania',
    '智利': 'Chile',
    '哈萨克斯坦': 'Kazakhstan',
    '赞比亚': 'Zambia',
    '危地马拉': 'Guatemala',
    '厄瓜多尔': 'Ecuador',
    '叙利亚': 'Syria',
    '荷兰': 'Netherlands',
    '塞内加尔': 'Senegal',
    '柬埔寨': 'Cambodia',
    '乍得': 'Chad',
    '索马里': 'Somalia',
    '津巴布韦': 'Zimbabwe',
    '几内亚': 'Guinea',
    '卢旺达': 'Rwanda',
    '贝宁': 'Benin',
    '布隆迪': 'Burundi',
    '突尼斯': 'Tunisia',
    '玻利维亚': 'Bolivia',
    '比利时': 'Belgium',
    '海地': 'Haiti',
    '古巴': 'Cuba',
    '南苏丹': 'South Sudan',
    '多米尼加共和国': 'Dominican Republic',
    '捷克共和国': 'Czech Republic',
    '希腊': 'Greece',
    '约旦': 'Jordan',
    '葡萄牙': 'Portugal',
    '阿塞拜疆': 'Azerbaijan',
    '瑞典': 'Sweden',
    '洪都拉斯': 'Honduras',
    '阿联酋': 'United Arab Emirates',
    '匈牙利': 'Hungary',
    '塔吉克斯坦': 'Tajikistan',
    '白俄罗斯': 'Belarus',
    '奥地利': 'Austria',
    '巴布亚新几内亚': 'Papua New Guinea',
    '塞尔维亚': 'Serbia',
    '以色列': 'Israel',
    '瑞士': 'Switzerland',
    '多哥': 'Togo',
    '塞拉利昂': 'Sierra Leone',
    '老挝': 'Laos',
    '巴拉圭': 'Paraguay',
    '保加利亚': 'Bulgaria',
    '利比亚': 'Libya',
    '黎巴嫩': 'Lebanon',
    '尼加拉瓜': 'Nicaragua',
    '吉尔吉斯斯坦': 'Kyrgyzstan',
    '萨尔瓦多': 'El Salvador',
    '土库曼斯坦': 'Turkmenistan',
    '新加坡': 'Singapore',
    '丹麦': 'Denmark',
    '芬兰': 'Finland',
    '斯洛伐克': 'Slovakia',
    '挪威': 'Norway',
    '阿曼': 'Oman',
    '爱尔兰': 'Ireland',
    '新西兰': 'New Zealand',
    '摩尔多瓦': 'Moldova',
    '哥斯达黎加': 'Costa Rica',
    '格鲁吉亚': 'Georgia',
    '波多黎各': 'Puerto Rico',
    '波斯尼亚和黑塞哥维那': 'Bosnia and Herzegovina',
    '克罗地亚': 'Croatia',
    '乌拉圭': 'Uruguay',
    '蒙古': 'Mongolia',
    '亚美尼亚': 'Armenia',
    '牙买加': 'Jamaica',
    '卡塔尔': 'Qatar',
    '阿尔巴尼亚': 'Albania',
    '立陶宛': 'Lithuania',
    '纳米比亚': 'Namibia',
    '冈比亚': 'Gambia',
    '博茨瓦纳': 'Botswana',
    '加蓬': 'Gabon',
    '莱索托': 'Lesotho',
    '斯洛文尼亚': 'Slovenia',
    '几内亚比绍': 'Guinea-Bissau',
    '赤道几内亚': 'Equatorial Guinea',
    '巴林': 'Bahrain',
    '毛里求斯': 'Mauritius',
    '东帝汶': 'East Timor',
    '塞浦路斯': 'Cyprus',
    '斯威士兰': 'Eswatini',
    '吉布提': 'Djibouti',
    '斐济': 'Fiji',
    '科摩罗': 'Comoros',
    '圭亚那': 'Guyana',
    '不丹': 'Bhutan',
    '所罗门群岛': 'Solomon Islands',
    '黑山': 'Montenegro',
    '卢森堡': 'Luxembourg',
    '苏里南': 'Suriname',
    '佛得角': 'Cape Verde',
    '马尔代夫': 'Maldives',
    '马耳他': 'Malta',
    '文莱': 'Brunei',
    '伯利兹': 'Belize',
    '巴哈马': 'Bahamas',
    '冰岛': 'Iceland',
    '瓦努阿图': 'Vanuatu',
    '巴巴多斯': 'Barbados',
    '圣多美和普林西比': 'Sao Tome and Principe',
    '萨摩亚': 'Samoa',
    '圣卢西亚': 'Saint Lucia',
    '基里巴斯': 'Kiribati',
    '密克罗尼西亚': 'Micronesia',
    '格林纳达': 'Grenada',
    '圣文森特和格林纳丁斯': 'Saint Vincent and the Grenadines',
    '汤加': 'Tonga',
    '塞舌尔': 'Seychelles',
    '安提瓜和巴布达': 'Antigua and Barbuda',
    '安道尔': 'Andorra',
    '多米尼克': 'Dominica',
    '圣基茨和尼维斯': 'Saint Kitts and Nevis',
    '列支敦士登': 'Liechtenstein',
    '摩纳哥': 'Monaco',
    '马绍尔群岛': 'Marshall Islands',
    '圣马力诺': 'San Marino',
    '帕劳': 'Palau',
    '图瓦卢': 'Tuvalu',
    '瑙鲁': 'Nauru',
    '梵蒂冈': 'Vatican City',
  };

  const getCountryName = (country) => {
    if (!country) return '';
    return countryNameMap[country] || country;
  };

  const handleSaveLocation = () => {
    if (isSaved) {
      removeSavedLocation(currentLocation);
    } else {
      saveLocation(currentLocation);
    }
  };

  const WeatherIconComponent = LucideIcons[current?.weather_icons?.[0] ? 'Sun' : getWeatherIcon(current?.weather_descriptions?.[0])] || LucideIcons.Cloud;
  const uvInfo = formatUVIndex(current?.uv_index);

  return (
    <div className="space-y-6">
      {/* Header with location and actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-slate-400 mb-1">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">Current Location</span>
          </div>
          <h2 className="text-2xl font-bold text-white">
            {location?.name}, {getCountryName(location?.country)}
          </h2>
          <p className="text-slate-400 text-sm">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleSaveLocation}
            className={`glass-button-secondary p-2 ${isSaved ? 'text-rose-400' : ''}`}
          >
            <Heart className={`w-5 h-5 ${isSaved ? 'fill-rose-400' : ''}`} />
          </button>
          <button
            onClick={refreshWeather}
            className="glass-button-secondary p-2"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Weather Card */}
      <GlassCard className="relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-cyan-500/20 to-violet-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        
        <div className="relative grid md:grid-cols-2 gap-8 items-center">
          {/* Temperature Section */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-4">
              <WeatherIconComponent className="w-20 h-20 text-cyan-400" />
              <div>
                <p className="text-6xl font-bold text-white">
                  {formatTemperature(current?.temperature, units)}
                </p>
                <p className="text-xl text-slate-300 capitalize">
                  {current?.weather_descriptions?.[0] || 'Clear'}
                </p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-center md:justify-start gap-4 text-slate-400">
              <span className="flex items-center gap-1">
                <Thermometer className="w-4 h-4" />
                Feels like {formatTemperature(current?.feelslike, units)}
              </span>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="glass p-4 rounded-xl">
              <Droplets className="w-5 h-5 text-cyan-400 mb-2" />
              <p className="text-2xl font-semibold text-white">{formatHumidity(current?.humidity)}</p>
              <p className="text-sm text-slate-400">Humidity</p>
            </div>
            <div className="glass p-4 rounded-xl">
              <Wind className="w-5 h-5 text-violet-400 mb-2" />
              <p className="text-2xl font-semibold text-white">{formatWindSpeed(current?.wind_speed, units)}</p>
              <p className="text-sm text-slate-400">Wind Speed</p>
            </div>
            <div className="glass p-4 rounded-xl">
              <Gauge className="w-5 h-5 text-emerald-400 mb-2" />
              <p className="text-2xl font-semibold text-white">{formatPressure(current?.pressure)}</p>
              <p className="text-sm text-slate-400">Pressure</p>
            </div>
            <div className="glass p-4 rounded-xl">
              <Eye className="w-5 h-5 text-amber-400 mb-2" />
              <p className="text-2xl font-semibold text-white">{formatVisibility(current?.visibility, units)}</p>
              <p className="text-sm text-slate-400">Visibility</p>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Additional Details */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard padding="small" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
            <Sunrise className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <p className="text-white font-medium">{formatTime(currentWeather?.astronomy?.sunrise || '6:00')}</p>
            <p className="text-xs text-slate-400">Sunrise</p>
          </div>
        </GlassCard>

        <GlassCard padding="small" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-violet-500/20 flex items-center justify-center">
            <Sunset className="w-5 h-5 text-violet-400" />
          </div>
          <div>
            <p className="text-white font-medium">{formatTime(currentWeather?.astronomy?.sunset || '18:00')}</p>
            <p className="text-xs text-slate-400">Sunset</p>
          </div>
        </GlassCard>

        <GlassCard padding="small" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
            <Wind className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <p className="text-white font-medium">{current?.wind_dir || 'N'}</p>
            <p className="text-xs text-slate-400">Wind Direction</p>
          </div>
        </GlassCard>

        <GlassCard padding="small" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-rose-500/20 flex items-center justify-center">
            <Thermometer className="w-5 h-5 text-rose-400" />
          </div>
          <div>
            <p className="text-white font-medium">{uvInfo.value}</p>
            <p className="text-xs text-slate-400">UV Index ({uvInfo.level})</p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default CurrentWeather;
