# frozen_string_literal: true

#-- copyright
# OpenProject is an open source project management software.
# Copyright (C) the OpenProject GmbH
#
# This program is free software; you can redistribute it and/or
# modify it under the terms of the GNU General Public License version 3.
#
# OpenProject is a fork of ChiliProject, which is a fork of Redmine. The copyright follows:
# Copyright (C) 2006-2013 Jean-Philippe Lang
# Copyright (C) 2010-2013 the ChiliProject Team
#
# This program is free software; you can redistribute it and/or
# modify it under the terms of the GNU General Public License
# as published by the Free Software Foundation; either version 2
# of the License, or (at your option) any later version.
#
# This program is distributed in the hope that it will be useful,
# but WITHOUT ANY WARRANTY; without even the implied warranty of
# MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
# GNU General Public License for more details.
#
# You should have received a copy of the GNU General Public License
# along with this program. If not, see <https://www.gnu.org/licenses/>.
#
# See COPYRIGHT and LICENSE files for more details.
#++

require "spec_helper"

RSpec.describe Queries::Projects::Filters::CreatedAtFilter do
  it_behaves_like "basic query filter" do
    let(:class_key) { :created_at }
    let(:type) { :datetime_past }
    let(:model) { Project }
    let(:attribute) { :created_at }
    let(:values) { ["3"] }
    let(:admin) { build_stubbed(:admin) }
    let(:user) { build_stubbed(:user) }

    describe "#available?" do
      context "for an admin" do
        before do
          login_as admin
        end

        it "is true" do
          expect(instance)
            .to be_available
        end
      end

      context "for non admin" do
        before do
          login_as user
        end

        it "is true" do
          expect(instance)
            .to be_available
        end
      end
    end
  end

  it "filters for today from midnight to midnight in the user's time zone", with_env: { "TZ" => "UTC" } do
    Time.use_zone("Asia/Shanghai") do
      travel_to(Time.utc(2026, 12, 7, 22, 55)) do
        midnight = Time.zone.today.beginning_of_day
        next_midnight = midnight + 1.day

        create(:project, created_at: midnight - 1.second)
        first_today = create(:project, created_at: midnight)
        last_today = create(:project, created_at: next_midnight - 1.second)
        create(:project, created_at: next_midnight)

        filter = described_class.create!(operator: "t", values: [])

        expect(filter.apply_to(Project.all)).to contain_exactly(first_today, last_today)
      end
    end
  end
end
