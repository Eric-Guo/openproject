//-- copyright
// OpenProject is an open source project management software.
// Copyright (C) the OpenProject GmbH
//
// This program is free software; you can redistribute it and/or
// modify it under the terms of the GNU General Public License version 3.
//
// OpenProject is a fork of ChiliProject, which is a fork of Redmine. The copyright follows:
// Copyright (C) 2006-2013 Jean-Philippe Lang
// Copyright (C) 2010-2013 the ChiliProject Team
//
// This program is free software; you can redistribute it and/or
// modify it under the terms of the GNU General Public License
// as published by the Free Software Foundation; either version 2
// of the License, or (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
// See COPYRIGHT and LICENSE files for more details.
//++

import { TestBed } from '@angular/core/testing';
import moment from 'moment-timezone';
import { of } from 'rxjs';
import { ConfigurationService } from 'core-app/core/config/configuration.service';
import { TimezoneService } from 'core-app/core/datetime/timezone.service';
import { WeekdayService } from 'core-app/core/days/weekday.service';
import { PathHelperService } from 'core-app/core/path-helper/path-helper.service';
import { DayResourceService } from 'core-app/core/state/days/day.service';
import { States } from 'core-app/core/states/states.service';
import { IsolatedQuerySpace } from 'core-app/features/work-packages/directives/query-space/isolated-query-space';
import { WorkPackageViewBaselineService } from './wp-view-baseline.service';

describe('WorkPackageViewBaselineService', () => {
  let baseline:WorkPackageViewBaselineService;

  beforeEach(() => {
    moment.tz.setDefault('UTC');
    vi.spyOn(moment, 'now').mockReturnValue(Date.parse('2026-12-09T23:41:00Z'));

    TestBed.configureTestingModule({
      providers: [
        WorkPackageViewBaselineService,
        IsolatedQuerySpace,
        { provide: States, useValue: {} },
        { provide: PathHelperService, useValue: {} },
        { provide: ConfigurationService, useValue: {} },
        { provide: TimezoneService, useValue: { userTimezone: () => 'Europe/Berlin' } },
        { provide: WeekdayService, useValue: { isNonWorkingDay: () => false } },
        { provide: DayResourceService, useValue: { requireNonWorkingYears$: () => of([]) } },
      ],
    });

    baseline = TestBed.inject(WorkPackageViewBaselineService);
  });

  afterEach(() => {
    moment.tz.setDefault();
    vi.restoreAllMocks();
  });

  it.each([
    ['yesterdayDate', '2026-12-09'],
    ['lastWorkingDate', '2026-12-09'],
    ['lastweekDate', '2026-12-03'],
    ['lastMonthDate', '2026-11-10'],
  ] as const)('resolves %s using the account time zone across midnight', (preset, date) => {
    expect(baseline[preset]()).toBe(date);
  });
});
